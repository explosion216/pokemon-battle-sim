// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useTranslation } from "react-i18next";
import type { PokedexCatalog } from "../types";
import type { BootstrapError, CacheStatus } from "../hooks/useBootstrap";
import type { ImagePreloadState } from "../hooks/useImagePreload";

export function LandingPage({
  catalog,
  status,
  error,
  imagePreload,
  onRetry,
  onStart,
}: {
  catalog: PokedexCatalog | null;
  status: CacheStatus;
  error: BootstrapError | null;
  imagePreload: ImagePreloadState;
  onRetry: () => void;
  onStart: () => void;
}) {
  const { t } = useTranslation();
  const loading = status.status === "NOT_STARTED" || status.status === "INITIALIZING";

  return (
    <div className="app">
      <section className="hero">
        <div>
          <div className="hero-kicker">{t("landing.kicker")}</div>
          <div className="hero-title">
            {t("landing.titleLine1")}
            <br />
            {t("landing.titleLine2")}
          </div>
          <div className="hero-subtitle">{t("landing.subtitle")}</div>
          <span className="hero-feature">{t("landing.featureCache")}</span>
          <span className="hero-feature">{t("landing.featureTeam")}</span>
          <span className="hero-feature">{t("landing.featurePokedex")}</span>
        </div>
        <div className="hero-orbit">
          <div className="pokeball">
            <div className="pokeball-center" />
          </div>
        </div>
      </section>

      {loading && (
        <div className="card" style={{ marginTop: 18 }}>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>
            {t("landing.loadingTitle", { step: status.step, total: status.total_steps })}
          </div>
          <div className="muted" style={{ marginBottom: 10 }}>
            {status.message || t("landing.initializing")}
          </div>
          <div className="hp-bar-track" style={{ height: 10 }}>
            <div className="hp-bar-fill" style={{ width: `${status.progress}%`, background: "var(--accent-2)" }} />
          </div>
          <div className="muted" style={{ marginTop: 6 }}>
            {t("landing.progress", { progress: status.progress })}
          </div>
        </div>
      )}

      {error && (
        <div className="card" style={{ marginTop: 18 }}>
          <div className="error-banner">{error.banner}</div>
          <div className="muted" style={{ marginBottom: 10 }}>{error.detail}</div>
          <button className="primary" onClick={onRetry}>{t("landing.retry")}</button>
        </div>
      )}

      {catalog && !loading && !error && (
        <div className="card" style={{ marginTop: 18 }}>
          <div style={{ fontWeight: 700, color: "var(--success)" }}>
            {t("landing.readyTitle", {
              count: catalog.names.length,
              moves: Object.keys(catalog.moves).length,
            })}
          </div>
          <div className="muted" style={{ marginTop: 6 }}>
            {imagePreload.done
              ? t("landing.imagesDone", { total: imagePreload.total })
              : t("landing.imagesLoading", {
                  loaded: imagePreload.loaded,
                  total: imagePreload.total,
                })}
          </div>
          <button className="primary" style={{ marginTop: 12, width: "100%" }} onClick={onStart}>
            {t("landing.start")}
          </button>
        </div>
      )}
    </div>
  );
}
