import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import {
  getAvailableSemesters,
  getCourseBySlugs,
  countCourseQuestions,
  getCourseYears,
} from "@/data/semesters";
import QuestionCard from "@/components/QuestionCard";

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
    <div className="space-y-8">
      {/* Breadcrumb + Header */}
      <div>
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
          <span className="rounded-lg bg-card px-2.5 py-1 font-mono text-xs font-semibold text-foreground border border-border">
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
        </div>

        <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {course.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {course.description}
        </p>

        {/* Simple topic jump links */}
        <div className="mt-5 flex flex-wrap gap-2">
          {course.topics.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground hover:border-accent/50 hover:text-accent"
            >
              <span>{topic.title}</span>
              <span className="text-muted-foreground">({topic.questions.length})</span>
            </a>
          ))}
        </div>
      </div>

      {/* Topic sections */}
      <div className="space-y-12">
        {course.topics.map((topic) => (
          <section key={topic.id} id={topic.id} className="scroll-mt-24 space-y-4">
            <div className="border-b border-border pb-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {topic.title}
                </h2>
                <span className="text-xs font-semibold text-muted-foreground">
                  {topic.questions.length}{" "}
                  {topic.questions.length === 1 ? "question" : "questions"}
                </span>
              </div>
              {topic.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {topic.description}
                </p>
              )}
            </div>

            <div className="space-y-4">
              {topic.questions.map((question, idx) => (
                <QuestionCard key={question.id} question={question} index={idx} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="border-t border-border pt-6">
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
