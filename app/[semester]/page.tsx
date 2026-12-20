import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  Network,
  GitBranch,
  Sigma,
  MessageSquareText,
  BookOpen,
  Code2,
} from "lucide-react";
import {
  getAvailableSemesters,
  getSemesterBySlug,
  countCourseQuestions,
  getCourseYears,
} from "@/data/semesters";

const COURSE_ICONS: Record<string, typeof Cpu> = {
  algorithms: Cpu,
  networking: Network,
  toc: GitBranch,
  "linear-algebra": Sigma,
  buscom: MessageSquareText,
  "ooc-2": Code2,
};

export function generateStaticParams() {
  return getAvailableSemesters().map((s) => ({ semester: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ semester: string }>;
}) {
  const { semester: slug } = await params;
  const semester = getSemesterBySlug(slug);
  if (!semester) return {};
  return {
    title: `${semester.title} (${semester.yearLabel})`,
    description: semester.description,
  };
}

export default async function SemesterPage({
  params,
}: {
  params: Promise<{ semester: string }>;
}) {
  const { semester: slug } = await params;
  const semester = getSemesterBySlug(slug);
  if (!semester) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          All Semesters
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-full bg-landing-lime px-3 py-0.5 text-xs font-bold text-landing-lime-foreground">
            {semester.yearLabel}
          </span>
          <span className="text-xs font-semibold text-muted-foreground">
            {semester.courses.length} courses
          </span>
        </div>

        <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {semester.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {semester.description}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {semester.courses.map((course) => {
          const Icon = COURSE_ICONS[course.slug] ?? BookOpen;
          const totalQuestions = countCourseQuestions(course);
          const years = getCourseYears(course);

          return (
            <Link
              key={course.slug}
              href={`/${semester.slug}/${course.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-transform hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-accent group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {course.badge && (
                      <span className="rounded-full bg-tag-amber-bg px-2.5 py-0.5 text-xs font-semibold text-tag-amber-text">
                        {course.badge}
                      </span>
                    )}
                    <span className="rounded-lg bg-muted px-2.5 py-1 font-mono text-xs font-semibold text-foreground">
                      {course.code}
                    </span>
                  </div>
                </div>

                <h2 className="mt-4 text-xl font-bold tracking-tight text-foreground group-hover:text-accent">
                  {course.title}
                </h2>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span>{course.topics.length} topics</span>
                  <span>·</span>
                  <span>{totalQuestions} questions</span>
                  {years.length > 0 && (
                    <>
                      <span>·</span>
                      <span>{years.join(", ")}</span>
                    </>
                  )}
                </div>
                <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
