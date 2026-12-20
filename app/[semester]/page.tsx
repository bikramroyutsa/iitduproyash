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

interface CourseTheme {
  iconBox: string;
  glow: string;
  borderHover: string;
  watermark: string;
  arrowHover: string;
  codePill: string;
}

const COURSE_THEMES: Record<string, CourseTheme> = {
  algorithms: {
    iconBox:
      "bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:ring-emerald-400/25",
    glow: "from-emerald-500/12 via-emerald-500/[0.03] to-transparent dark:from-emerald-400/15 dark:via-emerald-400/[0.04] dark:to-transparent",
    borderHover: "hover:border-emerald-500/50 dark:hover:border-emerald-400/45",
    watermark: "text-emerald-600/[0.07] dark:text-emerald-300/[0.06]",
    arrowHover: "group-hover:bg-emerald-600 group-hover:text-white dark:group-hover:bg-emerald-400 dark:group-hover:text-[#07120D]",
    codePill: "bg-emerald-500/10 text-emerald-800 dark:bg-emerald-400/12 dark:text-emerald-200",
  },
  networking: {
    iconBox:
      "bg-teal-500/15 text-teal-700 ring-1 ring-teal-500/25 dark:bg-teal-400/15 dark:text-teal-300 dark:ring-teal-400/25",
    glow: "from-teal-500/12 via-teal-500/[0.03] to-transparent dark:from-teal-400/15 dark:via-teal-400/[0.04] dark:to-transparent",
    borderHover: "hover:border-teal-500/50 dark:hover:border-teal-400/45",
    watermark: "text-teal-600/[0.07] dark:text-teal-300/[0.06]",
    arrowHover: "group-hover:bg-teal-600 group-hover:text-white dark:group-hover:bg-teal-400 dark:group-hover:text-[#07120D]",
    codePill: "bg-teal-500/10 text-teal-800 dark:bg-teal-400/12 dark:text-teal-200",
  },
  toc: {
    iconBox:
      "bg-amber-500/15 text-amber-700 ring-1 ring-amber-500/30 dark:bg-amber-400/15 dark:text-amber-300 dark:ring-amber-400/25",
    glow: "from-amber-500/14 via-amber-500/[0.03] to-transparent dark:from-amber-400/14 dark:via-amber-400/[0.03] dark:to-transparent",
    borderHover: "hover:border-amber-500/55 dark:hover:border-amber-400/45",
    watermark: "text-amber-600/[0.08] dark:text-amber-300/[0.06]",
    arrowHover: "group-hover:bg-amber-500 group-hover:text-white dark:group-hover:bg-amber-400 dark:group-hover:text-[#07120D]",
    codePill: "bg-amber-500/10 text-amber-800 dark:bg-amber-400/12 dark:text-amber-200",
  },
  "linear-algebra": {
    iconBox:
      "bg-sky-500/15 text-sky-700 ring-1 ring-sky-500/25 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-sky-400/25",
    glow: "from-sky-500/12 via-sky-500/[0.03] to-transparent dark:from-sky-400/14 dark:via-sky-400/[0.03] dark:to-transparent",
    borderHover: "hover:border-sky-500/50 dark:hover:border-sky-400/45",
    watermark: "text-sky-600/[0.07] dark:text-sky-300/[0.06]",
    arrowHover: "group-hover:bg-sky-600 group-hover:text-white dark:group-hover:bg-sky-400 dark:group-hover:text-[#07120D]",
    codePill: "bg-sky-500/10 text-sky-800 dark:bg-sky-400/12 dark:text-sky-200",
  },
  buscom: {
    iconBox:
      "bg-rose-500/15 text-rose-700 ring-1 ring-rose-500/25 dark:bg-rose-400/15 dark:text-rose-300 dark:ring-rose-400/25",
    glow: "from-rose-500/12 via-rose-500/[0.03] to-transparent dark:from-rose-400/14 dark:via-rose-400/[0.03] dark:to-transparent",
    borderHover: "hover:border-rose-500/50 dark:hover:border-rose-400/45",
    watermark: "text-rose-600/[0.07] dark:text-rose-300/[0.06]",
    arrowHover: "group-hover:bg-rose-600 group-hover:text-white dark:group-hover:bg-rose-400 dark:group-hover:text-[#07120D]",
    codePill: "bg-rose-500/10 text-rose-800 dark:bg-rose-400/12 dark:text-rose-200",
  },
  "ooc-2": {
    iconBox:
      "bg-stone-500/15 text-stone-700 ring-1 ring-stone-500/25 dark:bg-zinc-400/15 dark:text-zinc-300 dark:ring-zinc-400/25",
    glow: "from-stone-500/10 via-stone-500/[0.02] to-transparent dark:from-zinc-400/10 dark:via-zinc-400/[0.02] dark:to-transparent",
    borderHover: "hover:border-amber-500/45 dark:hover:border-amber-400/40",
    watermark: "text-stone-600/[0.06] dark:text-zinc-300/[0.05]",
    arrowHover: "group-hover:bg-amber-600 group-hover:text-white dark:group-hover:bg-amber-400 dark:group-hover:text-[#07120D]",
    codePill: "bg-muted text-foreground",
  },
};

const DEFAULT_THEME: CourseTheme = COURSE_THEMES.algorithms;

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
          const theme = COURSE_THEMES[course.slug] ?? DEFAULT_THEME;
          const totalQuestions = countCourseQuestions(course);
          const years = getCourseYears(course);

          return (
            <Link
              key={course.slug}
              href={`/${semester.slug}/${course.slug}`}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${theme.borderHover}`}
            >
              {/* Soft accent gradient wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow}`}
              />

              {/* Subtle oversized watermark icon */}
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className={`pointer-events-none absolute -bottom-5 -right-5 h-36 w-36 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${theme.watermark}`}
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${theme.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {course.badge && (
                      <span className="rounded-full bg-tag-amber-bg px-2.5 py-0.5 text-[11px] font-semibold text-tag-amber-text">
                        {course.badge}
                      </span>
                    )}
                    <span
                      className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold tracking-tight ${theme.codePill}`}
                    >
                      {course.code}
                    </span>
                  </div>
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
                  {course.title}
                </h2>
              </div>

              <div className="relative mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {totalQuestions} Qs
                  </span>
                  <span>·</span>
                  <span>{course.topics.length} topics</span>
                  {years.length > 0 && (
                    <>
                      <span>·</span>
                      <span>
                        {years.length > 1
                          ? `${years[0]}–${years[years.length - 1]}`
                          : years[0]}
                      </span>
                    </>
                  )}
                </div>
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background/70 text-foreground transition-all duration-200 ${theme.arrowHover}`}
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
