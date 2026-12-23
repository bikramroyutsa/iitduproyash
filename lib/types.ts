export type ExamType = "Final" | "Midterm";

export interface QuestionImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Question {
  id: string;
  /** Question text supporting LaTeX ($...$, $$...$$), markdown tables, and **bold**. */
  text: string;
  /** Year the exam took place, e.g. 2024 or 2025 */
  year: number;
  /** Batch label, e.g. "BSSE 15" or "BSSE 16" */
  batch: string;
  /** Final or Midterm */
  exam: ExamType;
  /** Optional marks allocated to this question/sub-part */
  marks?: number | string;
  /** Optional original question number on the paper, e.g. "1(c)" or "Q2" */
  originalRef?: string;
  /** Optional cropped diagrams attached to this question */
  images?: QuestionImage[];
  /** Optional monospace code/pseudocode block */
  code?: string;
  /** Optional ID of an earlier identical question to merge with (when wording/labels differ slightly) */
  sameAs?: string;
}

export interface TopicGroup {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

export interface Course {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  semesterNumber: number;
  /** Optional status tag shown on the course card and header (e.g. "Not in current syllabus") */
  badge?: string;
  topics: TopicGroup[];
}

export interface Semester {
  number: number;
  slug: string;
  ordinal: string;
  yearLabel: string;
  title: string;
  description: string;
  available: boolean;
  courses: Course[];
}
