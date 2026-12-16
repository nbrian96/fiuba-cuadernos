import type {
  CourseManifest,
  ExerciseFrontmatter,
  ParcialScope,
  StudyMode,
} from "@/schemas/academic";
import { withBase } from "@/utils/paths";

export function getParcialScopeLabel(scope: ParcialScope): string {
  if (scope === "primer-parcial") return "1.º Parcial";
  if (scope === "segundo-parcial") return "2.º Parcial";
  return "Examen Final";
}

export interface ExerciseFilterItem {
  id: string;
  courseId: string;
  number: number | null;
  title: string;
  unit: string;
  unitName?: string;
  entityType: ExerciseFrontmatter["entityType"];
  provenance: ExerciseFrontmatter["provenance"];
  priority: ExerciseFrontmatter["priority"];
  difficulty: ExerciseFrontmatter["difficulty"];
  origin: string;
  isParcial: boolean;
  parcialScope?: ParcialScope;
  detailHref: string;
  excerpt?: string;
}

export interface ExerciseFilterCriteria {
  mode: StudyMode;
  difficulty: "all" | 1 | 2 | 3 | 4 | 5;
  unit: "all" | string;
  onlyParcial: boolean;
  parcialScope?: "all" | ParcialScope;
  query: string;
}

export interface ExerciseFilterSummary {
  totalExercises: number;
  visibleCount: number;
  masteredTotalCount: number;
  masteredVisibleCount: number;
  emergencyCount: number;
  tacticalCount: number;
  parcial1Count: number;
  parcial2Count: number;
  finalCount: number;
  progressPercent: number;
}

export function matchesStudyMode(
  item: Pick<ExerciseFilterItem, "id" | "priority">,
  mode: StudyMode,
  masteredIds: ReadonlySet<string>,
): boolean {
  if (mode === "emergency") {
    return item.priority === "imprescindible";
  }
  if (mode === "tactical") {
    return !masteredIds.has(item.id) || item.priority === "importante";
  }
  return true;
}

export function matchesExerciseQuery(
  item: ExerciseFilterItem,
  rawQuery: string,
): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const scopeTerms =
    item.parcialScope === "primer-parcial"
      ? "primer parcial 1er parcial 1.º parcial evaluacion 1"
      : item.parcialScope === "segundo-parcial"
        ? "segundo parcial 2do parcial 2.º parcial evaluacion 2"
        : item.parcialScope === "final"
          ? "final examen final integrador"
          : "";

  const haystack = [
    item.id,
    item.title,
    item.origin,
    item.unit,
    item.unitName ?? "",
    item.excerpt ?? "",
    scopeTerms,
    item.number !== null ? `ej ${item.number}` : "",
    item.number !== null ? `ejercicio ${item.number}` : "",
    item.number !== null ? `#${item.number}` : "",
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

export function filterExercises(
  items: readonly ExerciseFilterItem[],
  criteria: ExerciseFilterCriteria,
  masteredIds: ReadonlySet<string>,
): ExerciseFilterItem[] {
  return items.filter((item) => {
    if (!matchesStudyMode(item, criteria.mode, masteredIds)) {
      return false;
    }
    if (criteria.difficulty !== "all" && item.difficulty !== criteria.difficulty) {
      return false;
    }
    if (criteria.unit !== "all" && item.unit !== criteria.unit) {
      return false;
    }
    if (criteria.onlyParcial && !item.isParcial) {
      return false;
    }
    if (
      criteria.parcialScope &&
      criteria.parcialScope !== "all" &&
      item.parcialScope !== criteria.parcialScope
    ) {
      return false;
    }
    if (!matchesExerciseQuery(item, criteria.query)) {
      return false;
    }
    return true;
  });
}

export function computeFilterSummary(
  allItems: readonly ExerciseFilterItem[],
  visibleItems: readonly ExerciseFilterItem[],
  masteredIds: ReadonlySet<string>,
): ExerciseFilterSummary {
  let emergencyCount = 0;
  let tacticalCount = 0;
  let masteredTotalCount = 0;
  let parcial1Count = 0;
  let parcial2Count = 0;
  let finalCount = 0;

  for (const item of allItems) {
    if (item.priority === "imprescindible") emergencyCount++;
    if (matchesStudyMode(item, "tactical", masteredIds)) tacticalCount++;
    if (masteredIds.has(item.id)) masteredTotalCount++;
    if (item.parcialScope === "primer-parcial") parcial1Count++;
    if (item.parcialScope === "segundo-parcial") parcial2Count++;
    if (item.parcialScope === "final") finalCount++;
  }

  let masteredVisibleCount = 0;
  for (const item of visibleItems) {
    if (masteredIds.has(item.id)) masteredVisibleCount++;
  }

  const visibleCount = visibleItems.length;
  const progressPercent =
    visibleCount > 0 ? Math.round((masteredVisibleCount / visibleCount) * 100) : 0;

  return {
    totalExercises: allItems.length,
    visibleCount,
    masteredTotalCount,
    masteredVisibleCount,
    emergencyCount,
    tacticalCount,
    parcial1Count,
    parcial2Count,
    finalCount,
    progressPercent,
  };
}

export function sortCourseExercises<T extends { data: Pick<ExerciseFrontmatter, "id" | "number"> }>(
  entries: readonly T[],
): T[] {
  return [...entries].sort((a, b) => {
    if (a.data.number !== null && b.data.number !== null) {
      return a.data.number - b.data.number;
    }
    if (a.data.number !== null) return -1;
    if (b.data.number !== null) return 1;
    return a.data.id.localeCompare(b.data.id);
  });
}

export function toExerciseFilterItems(
  courseId: string,
  entries: readonly { data: ExerciseFrontmatter }[],
  units: readonly CourseManifest["units"][number][],
): ExerciseFilterItem[] {
  const unitNameBySlug = new Map(units.map((u) => [u.slug, u.name]));
  return entries.map((entry) => ({
    id: entry.data.id,
    courseId: entry.data.courseId,
    number: entry.data.number,
    title: entry.data.title,
    unit: entry.data.unit,
    unitName: unitNameBySlug.get(entry.data.unit) ?? entry.data.unit,
    entityType: entry.data.entityType,
    provenance: entry.data.provenance,
    priority: entry.data.priority,
    difficulty: entry.data.difficulty,
    origin: entry.data.origin,
    isParcial: entry.data.isParcial,
    parcialScope: entry.data.parcialScope,
    detailHref: withBase(`/${courseId}/ejercicios/${entry.data.id}/`),
  }));
}
