// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useTranslation } from "react-i18next";

export function BattleHeader({
  mode,
  onModeChange,
  onExit,
}: {
  mode: "fast" | "normal";
  onModeChange: (m: "fast" | "normal") => void;
  onExit: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="topbar">
      <h1>{t("battle.title")}</h1>
      <div className="row">
        <div className="seg">
          <button
            className={mode === "fast" ? "active" : ""}
            onClick={() => onModeChange("fast")}
          >
            {t("battle.fast")}
          </button>
          <button
            className={mode === "normal" ? "active" : ""}
            onClick={() => onModeChange("normal")}
          >
            {t("battle.normal")}
          </button>
        </div>
        <button className="danger" onClick={onExit}>
          {t("battle.exit")}
        </button>
      </div>
    </div>
  );
}
