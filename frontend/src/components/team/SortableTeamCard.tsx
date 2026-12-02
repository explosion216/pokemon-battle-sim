// AI-GENERATED: This file was developed with AI assistance (Codex and DeepSeek). See README.md "AI Acknowledgement" and AI_USAGE.md for details.
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTranslation } from "react-i18next";
import type { CSSProperties } from "react";
import type { BuiltPokemon } from "../../types";
import { TeamPokemonCard } from "./TeamPokemonCard";

/**
 * A reorderable slot inside "My Team". Uses a stable `team:{entryId}` id so
 * drag identities never depend on array indices.
 */
export function SortableTeamCard({
  entryId,
  pokemon,
  index,
  onEdit,
  onRemove,
}: {
  entryId: string;
  pokemon: BuiltPokemon;
  index: number;
  onEdit: () => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: `team:${entryId}` });

  const style: CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={isDragging ? "team-slot dragging" : "team-slot"}
    >
      <div className="slot-badge">
        <span
          className="type-chip"
          style={{ background: "var(--accent-2)", fontWeight: 800, color: "#0d1520" }}
        >
          {index + 1}
        </span>
        <span className="muted" style={{ fontSize: "0.74rem" }}>
          {index === 0 ? t("team.lead") : t("team.bench")}
        </span>
      </div>
      <TeamPokemonCard
        id={entryId}
        pokemon={pokemon}
        actions={[
          { key: "edit", label: t("team.edit"), onClick: onEdit },
          { key: "remove", label: t("team.remove"), cls: "danger", onClick: onRemove },
        ]}
      />
    </div>
  );
}
