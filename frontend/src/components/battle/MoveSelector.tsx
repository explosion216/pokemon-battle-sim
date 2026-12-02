// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { MoveInfo } from "../../types";
import { titleCase, typeColor } from "../../utils/format";
import { MoveTooltip } from "../MoveTooltip";

export function MoveSelector({
  moves,
  onUse,
  onBack,
  busy,
}: {
  moves: MoveInfo[];
  onUse: (index: number) => void;
  onBack: () => void;
  busy: boolean;
}) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(0);
  const [tip, setTip] = useState<{ x: number; y: number; move: MoveInfo } | null>(null);
  const idx = moves[selected] ? selected : 0;
  const chosen = moves[idx];

  return (
    <div className="card">
      <h4>{t("battle.chooseMove")}</h4>
      <div className="btn-grid">
        {moves.slice(0, 4).map((m, i) => {
          const usable = m.current_pp > 0;
          return (
            <div key={m.name} className="btn-cell">
              <button
                className={i === idx ? "primary" : ""}
                disabled={!usable}
                onClick={() => setSelected(i)}
                onMouseMove={(e) => setTip({ x: e.clientX, y: e.clientY, move: m })}
                onMouseLeave={() => setTip(null)}
                onFocus={() => setTip((t) => t ?? { x: 0, y: 0, move: m })}
                onBlur={() => setTip(null)}
              >
                {titleCase(m.name)}
              </button>
              <div className="muted">
                <span className="type-chip" style={{ background: typeColor(m.move_type) }}>
                  {m.move_type.toUpperCase()}
                </span>
                {t("battle.moveInfo", {
                  power: m.power || "—",
                  accuracy: m.accuracy,
                  current: m.current_pp,
                  pp: m.pp,
                })}
              </div>
              {!usable && <div className="muted">{t("battle.noPP")}</div>}
            </div>
          );
        })}
      </div>
      <div className="row" style={{ marginTop: 10 }}>
        <button
          className="primary"
          disabled={busy || !chosen || chosen.current_pp <= 0}
          onClick={() => onUse(idx)}
        >
          {t("battle.use", { name: chosen ? titleCase(chosen.name) : "" })}
        </button>
        <button onClick={onBack}>{t("common.back")}</button>
      </div>

      <MoveTooltip
        move={tip?.move}
        tip={tip ? { x: tip.x, y: tip.y } : null}
        onClose={() => setTip(null)}
      />
    </div>
  );
}
