import Link from "next/link";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import { getAvailableSemesters, countCourseQuestions } from "@/data/semesters";

export default function HomePage() {
  const semesters = getAvailableSemesters();

  return (
    <div className="space-y-8">
      {/* Hero section in Proyash's deep green palette */}
      <section className="rounded-3xl bg-practice-hero px-6 py-8 text-white shadow-sm sm:px-10 sm:py-11">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-white/95">
          <Layers className="h-3.5 w-3.5" />
          IIT, University of Dhaka · BSSE
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Previous Year Questions
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          Organized topic-by-topic from seniors&apos; midterm and final exams, with diagrams, year, and marks right beside every question.
        </p>
      </section>

      {/* Semesters section — currently showing 3rd semester */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Semesters
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Showing 3rd semester now. More semesters will be added over time.
            </p>
          </div>
          <span className="hidden rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground sm:inline-flex">
            1 of 8 semesters live
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {semesters.map((semester) => {
            const totalQuestions = semester.courses.reduce(
              (sum, c) => sum + countCourseQuestions(c),
              0
            );

            return (
              <Link
                key={semester.slug}
                href={`/${semester.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs transition-transform hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-landing-lime px-2.5 py-0.5 text-xs font-bold text-landing-lime-foreground">
                      {semester.yearLabel}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      Sem {semester.number} / 8
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground group-hover:text-accent">
                    {semester.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {semester.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5 text-accent" />
                    {semester.courses.length} courses · {totalQuestions} questions
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Open
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
