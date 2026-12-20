import type { Course, Semester } from "@/lib/types";
import { algorithmsCourse } from "./sem3/algorithms";
import { networkingCourse } from "./sem3/networking";
import { tocCourse } from "./sem3/toc";
import { linearAlgebraCourse } from "./sem3/linear-algebra";
import { buscomCourse } from "./sem3/buscom";
import { ooc2Course } from "./sem3/ooc2";

export const SEMESTERS: Semester[] = [
  {
    number: 1,
    slug: "sem-1",
    ordinal: "1st Semester",
    yearLabel: "1st Year · 1-1",
    title: "1st Semester",
    description: "Courses will be added soon.",
    available: false,
    courses: [],
  },
  {
    number: 2,
    slug: "sem-2",
    ordinal: "2nd Semester",
    yearLabel: "1st Year · 1-2",
    title: "2nd Semester",
    description: "Courses will be added soon.",
    available: false,
    courses: [],
  },
  {
    number: 3,
    slug: "sem-3",
    ordinal: "3rd Semester",
    yearLabel: "2nd Year · 2-1",
    title: "3rd Semester",
    description: "Previous year midterm and final questions from 14 Batch (2023), 15 Batch (2024), 16 Batch (2025), and 17 Batch (2026).",
    available: true,
    courses: [
      algorithmsCourse,
      networkingCourse,
      tocCourse,
      linearAlgebraCourse,
      buscomCourse,
      ooc2Course,
    ],
  },
  {
    number: 4,
    slug: "sem-4",
    ordinal: "4th Semester",
    yearLabel: "2nd Year · 2-2",
    title: "4th Semester",
    description: "Courses will be added soon.",
    available: false,
    courses: [],
  },
  {
    number: 5,
    slug: "sem-5",
    ordinal: "5th Semester",
    yearLabel: "3rd Year · 3-1",
    title: "5th Semester",
    description: "Courses will be added soon.",
    available: false,
    courses: [],
  },
  {
    number: 6,
    slug: "sem-6",
    ordinal: "6th Semester",
    yearLabel: "3rd Year · 3-2",
    title: "6th Semester",
    description: "Courses will be added soon.",
    available: false,
    courses: [],
  },
  {
    number: 7,
    slug: "sem-7",
    ordinal: "7th Semester",
    yearLabel: "4th Year · 4-1",
    title: "7th Semester",
    description: "Courses will be added soon.",
    available: false,
    courses: [],
  },
  {
    number: 8,
    slug: "sem-8",
    ordinal: "8th Semester",
    yearLabel: "4th Year · 4-2",
    title: "8th Semester",
    description: "Courses will be added soon.",
    available: false,
    courses: [],
  },
];

export function getAvailableSemesters(): Semester[] {
  return SEMESTERS.filter((s) => s.available);
}

export function getSemesterBySlug(slug: string): Semester | undefined {
  return SEMESTERS.find((s) => s.slug === slug && s.available);
}

export function getCourseBySlugs(semesterSlug: string, courseSlug: string): {
  semester: Semester;
  course: Course;
} | undefined {
  const semester = getSemesterBySlug(semesterSlug);
  if (!semester) return undefined;
  const course = semester.courses.find((c) => c.slug === courseSlug);
  if (!course) return undefined;
  return { semester, course };
}

export function countCourseQuestions(course: Course): number {
  return course.topics.reduce((acc, t) => acc + t.questions.length, 0);
}

export function getCourseYears(course: Course): number[] {
  const years = new Set<number>();
  for (const t of course.topics) {
    for (const q of t.questions) {
      years.add(q.year);
    }
  }
  return Array.from(years).sort((a, b) => a - b);
}
