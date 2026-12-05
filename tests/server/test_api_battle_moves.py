"""Move submission endpoint tests."""

from helpers import (
    default_battle_payload,
    make_client,
    make_pokemon,
    make_move,
    team_to_json,
)


def _create(client):
    return client.post("/api/v1/battles", json=default_battle_payload()).json()["battle_id"]


def test_submit_valid_move_advances_turn():
    client = make_client()
    battle_id = _create(client)
    before = client.get(f"/api/v1/battles/{battle_id}").json()

    response = client.post(f"/api/v1/battles/{battle_id}/moves", json={"move_index": 0})
    assert response.status_code == 200
    body = response.json()
    assert body["turn"] == 1
    assert body["status"] == "waiting_for_action"
    assert body["needs_switch"] is False

    after = client.get(f"/api/v1/battles/{battle_id}").json()
    assert after["turn_count"] == before["turn_count"] + 1
    # PP was deducted exactly once.
    assert after["player_active"]["moves"][0]["current_pp"] == 19


def test_submit_zero_pp_move_is_rejected_without_consuming_turn():
    client = make_client()
    battle_id = _create(client)
    before = client.get(f"/api/v1/battles/{battle_id}").json()

    # Drain the first move's PP directly via the manager, then try to use it.
    session = client.app.state.manager.get_session(battle_id)
    session.player_team[0]["pokemon"].moves[0].current_pp = 0

    response = client.post(f"/api/v1/battles/{battle_id}/moves", json={"move_index": 0})
    assert response.status_code == 400
    assert response.json()["detail"]["code"] == "NO_PP"

    after = client.get(f"/api/v1/battles/{battle_id}").json()
    assert after["turn_count"] == before["turn_count"]  # turn not consumed


def test_submit_invalid_move_index_is_rejected():
    client = make_client()
    battle_id = _create(client)
    before = client.get(f"/api/v1/battles/{battle_id}").json()

    response = client.post(f"/api/v1/battles/{battle_id}/moves", json={"move_index": 99})
    assert response.status_code == 400
    assert response.json()["detail"]["code"] == "INVALID_MOVE"

    after = client.get(f"/api/v1/battles/{battle_id}").json()
    assert after["turn_count"] == before["turn_count"]


def test_submit_move_to_unknown_battle_is_404():
    client = make_client()
    response = client.post("/api/v1/battles/nope/moves", json={"move_index": 0})
    assert response.status_code == 404


def test_transform_state_exposes_species_and_transformed_into():
    """A transformed Ditto keeps its name but exposes its copied species.

    Regression: the response schema once dropped ``species``/``transformed_into``,
    so the frontend fell back to ``name`` and the sprite reverted to Ditto at
    every turn end. The state DTO must carry both fields through the API.
    """
    client = make_client()
    ditto = make_pokemon("ditto", ability="limber",
                         moves=[make_move("transform", power=0, damage_class="status")])
    gengar = make_pokemon("gengar", ability="levitate", types=["ghost", "poison"],
                          moves=[make_move("shadow-ball", power=80, damage_class="special",
                                           move_type="ghost")])
    payload = {
        "player_team": team_to_json([{"id": "p1", "pokemon": ditto}]),
        "opponent_team": team_to_json([{"id": "o1", "pokemon": gengar}]),
        "mode": "normal",
    }
    battle_id = client.post("/api/v1/battles", json=payload).json()["battle_id"]

    client.post(f"/api/v1/battles/{battle_id}/moves", json={"move_index": 0})

    active = client.get(f"/api/v1/battles/{battle_id}").json()["player_active"]
    assert active["name"] == "ditto"                 # identity preserved
    assert active["species"] == "gengar"             # sprite key is the copied form
    assert active["transformed_into"] == "gengar"
