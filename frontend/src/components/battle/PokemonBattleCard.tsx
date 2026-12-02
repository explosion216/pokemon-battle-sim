// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useTranslation } from "react-i18next";
import { titleCase, typeName } from "../../utils/format";
import { getPokemonImage } from "../../utils/pokemonAssets";
import { StatusChips } from "../StatusChips";
import type { TeamMemberInfo } from "../../types";
import { HealthBar } from "./HealthBar";
import { StatStages } from "./StatStages";

export function PokemonBattleCard({
  member,
  side,
}: {
  member: TeamMemberInfo;
  side: "player" | "opponent";
}) {
  const { t } = useTranslation();
  const isOpponent = side === "opponent";
  // Battle cards use the local full artwork, keyed by species name.
  const src = getPokemonImage(member.name, "full");
  return (
    <div className={`pokemon-battle-card ${isOpponent ? "opponent" : "player"}`}>
      <img
        className="sprite"
        src={src}
        alt={member.name}
        onError={(e) => {
          // Missing image: hide it (no broken-image icon); name/HP remain visible.
          (e.target as HTMLImageElement).style.visibility = "hidden";
        }}
      />
      <div className="info">
        <div className="name">
          {titleCase(member.name)} · Lv.{member.level}
        </div>
        <div className="meta">
          {t("common.types")}：{member.types.map(typeName).join(" / ")} · {t("common.ability")}：
          {titleCase(member.ability)}
        </div>
        <HealthBar current={member.current_hp} max={member.max_hp} />
        <StatusChips
          status={member.status}
          volatileStatuses={member.volatile_statuses}
          substituteHp={member.substitute_hp}
        />
        <StatStages stages={member.stat_stages} />
      </div>
    </div>
  );
}
