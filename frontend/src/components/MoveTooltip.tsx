// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useTranslation } from "react-i18next";
import { titleCase, typeColor, typeName, moveClassName, statName } from "../utils/format";

/** Minimal move fields shared by MoveProfile and the battle MoveInfo DTO. */
export interface MoveDetailData {
  name: string;
  move_type: string;
  damage_class: string;
  power: number;
  accuracy: number;
  pp: number;
  priority?: number;
  effect_entries?: string[];
  effect_chance?: number | null;
  stat_changes?: Record<string, number>;
  ailment?: string | null;
}

/**
 * Shared move detail popup. Rendered at a fixed position so it is never
 * clipped by a parent's ``overflow``, and it does not capture pointer events so
 * the underlying buttons stay clickable.
 */
export function MoveTooltip({
  move,
  tip,
  onClose,
}: {
  move?: MoveDetailData;
  tip: { x: number; y: number } | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  if (!tip || !move) return null;
  const changes = move.stat_changes ?? {};
  const entries = move.effect_entries ?? [];
  return (
    <div className="move-tooltip" style={{ left: tip.x + 14, top: tip.y + 14 }} onMouseLeave={onClose}>
      <div className="tt-title">{titleCase(move.name)}</div>
      <div className="tt-row">
        <span className="type-chip" style={{ background: typeColor(move.move_type) }}>
          {typeName(move.move_type)}
        </span>
        {moveClassName(move.damage_class)}
      </div>
      <div className="tt-grid">
        <span>{t("move.power")}：{move.power || "—"}</span>
        <span>{t("move.accuracy")}：{move.accuracy}%</span>
        <span>{t("move.pp")}：{move.pp}</span>
        <span>{t("move.priority")}：{move.priority ?? 0}</span>
      </div>
      <div className="tt-effect">{entries[0] || t("move.noEffect")}</div>
      {move.effect_chance != null && (
        <div className="tt-row">{t("move.effectChance")}：{move.effect_chance}%</div>
      )}
      {Object.keys(changes).length > 0 && (
        <div className="tt-row">
          {t("event.stat_change")}：{" "}
          {Object.entries(changes)
            .map(([k, v]) => `${statName(k)} ${v > 0 ? "+" : ""}${v}`)
            .join("、")}
        </div>
      )}
      {move.ailment && move.ailment !== "none" && move.ailment !== "unknown" && (
        <div className="tt-row">{t("event.status_apply")}：{move.ailment}</div>
      )}
    </div>
  );
}
