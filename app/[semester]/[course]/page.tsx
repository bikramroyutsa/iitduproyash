import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import {
  getAvailableSemesters,
  getCourseBySlugs,
  countCourseQuestions,
  getCourseYears,
} from "@/data/semesters";
import CourseTopics from "@/components/CourseTopics";
import ExportPdfButton from "@/components/ExportPdfButton";

export function generateStaticParams() {
  const params: { semester: string; course: string }[] = [];
  for (const semester of getAvailableSemesters()) {
    for (const course of semester.courses) {
      params.push({ semester: semester.slug, course: course.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ semester: string; course: string }>;
}) {
  const { semester: semesterSlug, course: courseSlug } = await params;
  const result = getCourseBySlugs(semesterSlug, courseSlug);
  if (!result) return {};
  return {
    title: `${result.course.code}: ${result.course.title}`,
    description: result.course.description,
  };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ semester: string; course: string }>;
}) {
  const { semester: semesterSlug, course: courseSlug } = await params;
  const result = getCourseBySlugs(semesterSlug, courseSlug);
  if (!result) notFound();

  const { semester, course } = result;
  const totalQuestions = countCourseQuestions(course);
  const years = getCourseYears(course);

  return (
    <div className="space-y-6">
      {/* Breadcrumb + Header (hidden on print — ExamPaperPrintView renders the authentic header) */}
      <div className="print:hidden">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-muted-foreground"
        >
          <Link href="/" className="hover:text-accent">
            Semesters
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={`/${semester.slug}`} className="hover:text-accent">
            {semester.title}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{course.shortTitle}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-xs font-semibold text-foreground">
            {course.code}
          </span>
          <span className="rounded-full bg-landing-lime px-2.5 py-0.5 text-xs font-bold text-landing-lime-foreground">
            {totalQuestions} questions
          </span>
          {years.length > 0 && (
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
              {years.join(" & ")}
            </span>
          )}
          {course.badge && (
            <span className="rounded-full bg-tag-amber-bg px-2.5 py-0.5 text-xs font-semibold text-tag-amber-text">
              {course.badge}
            </span>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {course.title}
          </h1>
          <ExportPdfButton />
        </div>
      </div>

      {/* Topic jump links + collapsible topic sections */}
      <CourseTopics
        course={course}
        semesterTitle={semester.title}
        topics={course.topics}
      />

      <div className="border-t border-border pt-6 print:hidden">
        <Link
          href={`/${semester.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {semester.title} courses
        </Link>
      </div>
    </div>
  );
}
