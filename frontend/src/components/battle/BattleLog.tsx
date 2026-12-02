// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { BattleEvent } from "../../types";
import { eventText } from "../../utils/format";

export function BattleLog({ events }: { events: BattleEvent[] }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const groups = useMemo(() => {
    const out: { turn: number; lines: BattleEvent[] }[] = [];
    for (const e of events) {
      const last = out[out.length - 1];
      if (last && last.turn === e.turn) {
        last.lines.push(e);
      } else {
        out.push({ turn: e.turn, lines: [e] });
      }
    }
    return out;
  }, [events]);

  return (
    <div className="battle-log">
      <button onClick={() => setOpen((v) => !v)}>
        {t("battle.logToggle", { count: events.length })} {open ? "▲" : "▼"}
      </button>
      {open && (
        <div className="log-body">
          {!events.length && <div className="log-line">{t("battle.logEmpty")}</div>}
          {groups.map((g) => (
            <div key={g.turn}>
              <div className="turn-head">
                {g.turn === 0 ? t("battle.opening") : t("battle.turnLabel", { turn: g.turn })}
              </div>
              {g.lines.map((e) => (
                <div key={e.sequence} className="log-line">
                  - {eventText(e)}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
