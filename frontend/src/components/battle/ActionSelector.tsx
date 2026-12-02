// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { BattleStateResponse } from "../../types";
import { MoveSelector } from "./MoveSelector";
import { SwitchSelector } from "./SwitchSelector";

type View = "main" | "move" | "bag" | "pokemon";

export function ActionSelector({
  state,
  busy,
  onMove,
  onSwitch,
}: {
  state: BattleStateResponse;
  busy: boolean;
  onMove: (index: number) => void;
  onSwitch: (index: number) => void;
}) {
  const { t } = useTranslation();
  const [view, setView] = useState<View>("main");
  const [notice, setNotice] = useState<string | null>(null);

  // Reset to the main menu whenever a turn resolves (or a switch is required).
  useEffect(() => {
    setView("main");
    setNotice(null);
  }, [state.turn_count, state.needs_switch]);

  if (view === "move") {
    return (
      <MoveSelector
        moves={state.player_active.moves}
        busy={busy}
        onBack={() => setView("main")}
        onUse={onMove}
      />
    );
  }

  if (view === "bag") {
    return (
      <div className="card">
        <h4>{t("battle.bag")}</h4>
        <div className="muted">{t("battle.bagEmpty")}</div>
        <button onClick={() => setView("main")}>{t("common.back")}</button>
      </div>
    );
  }

  if (view === "pokemon") {
    return (
      <SwitchSelector
        team={state.player_team}
        activeIdx={state.player_idx}
        forced={false}
        busy={busy}
        onSwitch={onSwitch}
        onBack={() => setView("main")}
      />
    );
  }

  const items: { key: View; icon: string; label: string; desc: string }[] = [
    { key: "move", icon: "⚔️", label: t("battle.fight"), desc: t("battle.fightDesc") },
    { key: "bag", icon: "🎒", label: t("battle.bagLabel"), desc: t("battle.bagDesc") },
    { key: "pokemon", icon: "🔄", label: t("battle.pokemon"), desc: t("battle.pokemonDesc") },
    { key: "main", icon: "🏃", label: t("battle.run"), desc: t("battle.runDesc") },
  ];

  return (
    <div className="card">
      <h4>{t("battle.chooseAction")}</h4>
      {notice && <div className="error-banner">{notice}</div>}
      <div className="btn-grid">
        {items.map((it) => (
          <div key={it.key} className="btn-cell">
            <button
              onClick={() => {
                if (it.key === "main") {
                  setNotice(t("battle.noRun"));
                } else {
                  setNotice(null);
                  setView(it.key);
                }
              }}
            >
              {it.icon} {it.label}
            </button>
            <div className="muted">{it.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
