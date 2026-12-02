// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useTranslation } from "react-i18next";
import { weatherName, terrainName } from "../../utils/format";

export function BattleEnvironment({
  environment,
}: {
  environment: Record<string, unknown>;
}) {
  const { t } = useTranslation();
  const weather = environment?.weather as { name?: string; turns?: number } | undefined;
  const terrain = environment?.terrain as { name?: string; turns?: number } | undefined;
  const trickRoom = environment?.["trick-room"] as number | undefined;

  const weatherText =
    weather?.name
      ? weatherName(weather.name) + (weather.turns ? ` ${t("battle.turnsLeft", { turns: weather.turns })}` : "")
      : t("weather.none");
  const terrainText =
    terrain?.name
      ? terrainName(terrain.name) + (terrain.turns ? ` ${t("battle.turnsLeft", { turns: terrain.turns })}` : "")
      : t("terrain.none");

  return (
    <div className="env-banner">
      {t("battle.envBanner", { weather: weatherText, terrain: terrainText })}
      {trickRoom && trickRoom > 0 ? `　·　${t("battle.trickRoom", { turns: trickRoom })}` : ""}
    </div>
  );
}
