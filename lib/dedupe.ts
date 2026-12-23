import type { ExamType, Question, QuestionImage } from "./types";

export interface QuestionOccurrence {
  id: string;
  year: number;
  batch: string;
  exam: ExamType;
  marks?: number | string;
  originalRef?: string;
}

export interface MergedQuestion {
  /** Canonical ID (from the earliest occurrence) used for React keys and practiced state */
  id: string;
  text: string;
  code?: string;
  images?: QuestionImage[];
  /** All exam appearances of this identical question, sorted chronologically */
  occurrences: QuestionOccurrence[];
}

function normalizeForMatch(value: string): string {
  return value
    .toLowerCase()
    .replace(/\*\*|\*/g, "")
    .replace(/[`'"]/g, "")
    .replace(/\s+/g, " ")
    .replace(/[.,;?!:]+$/g, "")
    .replace(/\s*([.,;?!:])\s*/g, "$1 ")
    .trim();
}

function questionSignature(q: Question): string {
  const images = (q.images ?? [])
    .map((img) => img.src)
    .sort()
    .join("|");
  return `${normalizeForMatch(q.text)}||${normalizeForMatch(q.code ?? "")}||${images}`;
}

export function mergeDuplicateQuestions(questions: Question[]): MergedQuestion[] {
  const groups = new Map<string, Question[]>();
  const keyById = new Map<string, string>();

  for (const q of questions) {
    const aliasKey = q.sameAs ? keyById.get(q.sameAs) : undefined;
    const key = aliasKey ?? questionSignature(q);
    keyById.set(q.id, key);
    const existing = groups.get(key);
    if (existing) {
      existing.push(q);
    } else {
      groups.set(key, [q]);
    }
  }

  const merged: MergedQuestion[] = [];
  for (const group of groups.values()) {
    // Sort occurrences chronologically (oldest -> newest)
    const sorted = [...group].sort((a, b) => {
      if (a.year !== b.year) return a.year - b.year;
      if (a.exam !== b.exam) return a.exam === "Midterm" ? -1 : 1;
      return (a.originalRef ?? "").localeCompare(b.originalRef ?? "", undefined, {
        numeric: true,
      });
    });

    const primary = sorted[0];
    merged.push({
      id: primary.id,
      text: primary.text,
      code: primary.code,
      images: primary.images,
      occurrences: sorted.map((q) => ({
        id: q.id,
        year: q.year,
        batch: q.batch,
        exam: q.exam,
        marks: q.marks,
        originalRef: q.originalRef,
      })),
    });
  }

  return merged;
}
