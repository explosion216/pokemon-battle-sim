// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useTranslation } from "react-i18next";
import type { BattleEvent } from "../../types";
import { eventText } from "../../utils/format";

export function RecentBattle({
  recent,
  turn,
  playing,
}: {
  recent: BattleEvent[];
  turn: number;
  playing: boolean;
}) {
  const { t } = useTranslation();
  if (!recent.length) {
    return (
      <div className="recent-battle muted">
        {t("battle.recentWaiting", {
          text: playing ? t("battle.recentPlaying") : t("battle.recentIdle"),
        })}
      </div>
    );
  }
  return (
    <div className="recent-battle">
      <div style={{ fontWeight: 700, marginBottom: 4 }}>
        {t("battle.recentTitle", {
          turn,
          playing: playing ? `（${t("battle.recentPlaying")}）` : "",
        })}
      </div>
      {recent.map((e) => (
        <div key={e.sequence} className="event-line latest">
          {eventText(e)}
        </div>
      ))}
    </div>
  );
}
