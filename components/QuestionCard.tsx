"use client";

import { useState } from "react";
import type { MergedQuestion } from "@/lib/dedupe";
import SafeLatex from "./SafeLatex";
import { Calendar, Award, Check, ChevronDown, Star } from "lucide-react";
import { withBasePath } from "@/lib/asset";

function formatMarks(marks: number | string): string {
  if (typeof marks === "number") {
    return `${marks} ${marks === 1 ? "mark" : "marks"}`;
  }
  return `${marks} marks`;
}

export default function QuestionCard({
  question,
  index,
  practiced = false,
  onTogglePracticed,
  starred = false,
  onToggleStarred,
  sampleAnswer,
}: {
  question: MergedQuestion;
  index: number;
  practiced?: boolean;
  onTogglePracticed?: (id: string) => void;
  starred?: boolean;
  onToggleStarred?: (id: string) => void;
  sampleAnswer?: string;
}) {
  const [showAnswer, setShowAnswer] = useState(false);
  const fadedCls = practiced
    ? "opacity-50 grayscale transition-opacity duration-200 group-hover:opacity-75 print:opacity-100 print:grayscale-0"
    : "";
  const isRepeated = question.occurrences.length > 1;
  // Show a single marks badge when all occurrences share the same mark value
  const uniqueMarks = Array.from(
    new Set(
      question.occurrences
        .filter((o) => o.marks !== undefined)
        .map((o) => String(o.marks))
    )
  );
  const sharedMarks = uniqueMarks.length === 1 ? question.occurrences.find((o) => o.marks !== undefined)?.marks : undefined;

  return (
    <article
      className={`rounded-2xl border p-5 sm:p-6 print:break-inside-avoid print:border-zinc-300 print:bg-white print:shadow-none ${
        starred
          ? practiced
            ? "group border-amber-400/60 bg-amber-50/55 shadow-none dark:border-amber-400/40 dark:bg-amber-400/[0.06]"
            : "group border-amber-400/70 bg-amber-50/80 shadow-xs dark:border-amber-400/45 dark:bg-amber-400/[0.08]"
          : practiced
            ? "group border-border/70 bg-muted/70 shadow-none"
            : "group border-border bg-card shadow-xs"
      }`}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className={`flex flex-wrap items-center gap-2 ${fadedCls}`}>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-lg bg-muted px-2 text-xs font-bold text-foreground">
            {index + 1}
          </span>

          {question.occurrences.map((occ) => {
            const isMidterm = occ.exam === "Midterm";
            return (
              <span
                key={occ.id}
                className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-border/70 bg-muted/40 p-0.5 pr-2 text-xs"
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-tag-teal-bg px-2 py-0.5 font-semibold text-tag-teal-text">
                  <Calendar className="h-3 w-3" />
                  {occ.year}
                </span>
                <span className="inline-flex items-center rounded-full bg-landing-lime px-2 py-0.5 font-bold text-landing-lime-foreground">
                  {occ.batch}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 font-semibold ${
                    isMidterm
                      ? "bg-tag-amber-bg text-tag-amber-text"
                      : "bg-tag-blue-bg text-tag-blue-text"
                  }`}
                >
                  {occ.exam}
                </span>
                {occ.originalRef && (
                  <span className="font-medium text-muted-foreground">
                    Q{occ.originalRef}
                  </span>
                )}
                {sharedMarks === undefined && occ.marks !== undefined && (
                  <span className="font-semibold text-tag-violet-text">
                    · {formatMarks(occ.marks)}
                  </span>
                )}
              </span>
            );
          })}

          {isRepeated && (
            <span className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-accent">
              ×{question.occurrences.length}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {sharedMarks !== undefined && (
            <span
              className={`inline-flex items-center gap-1 rounded-full bg-tag-violet-bg px-2.5 py-0.5 text-xs font-semibold text-tag-violet-text ${fadedCls}`}
            >
              <Award className="h-3 w-3" />
              {formatMarks(sharedMarks)}
            </span>
          )}

          {onToggleStarred && (
            <button
              type="button"
              onClick={() => onToggleStarred(question.id)}
              aria-pressed={starred}
              aria-label={starred ? "Remove important star" : "Mark as important"}
              title={starred ? "Important — click to unstar" : "Mark as important"}
              className={`print:hidden inline-flex h-6 w-6 items-center justify-center rounded-full border cursor-pointer ${
                starred
                  ? "border-amber-400 bg-amber-400/20 text-amber-600 dark:border-amber-400/70 dark:bg-amber-400/20 dark:text-amber-300"
                  : "border-border bg-background text-muted-foreground hover:border-amber-400/70 hover:text-amber-500"
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${starred ? "fill-current" : ""}`} />
            </button>
          )}

          {onTogglePracticed && (
            <button
              type="button"
              onClick={() => onTogglePracticed(question.id)}
              aria-pressed={practiced}
              aria-label={practiced ? "Mark as not practiced" : "Mark as practiced"}
              title={practiced ? "Practiced — click to undo" : "Mark as practiced"}
              className={`print:hidden inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold cursor-pointer ${
                practiced
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-accent/60 hover:text-accent"
              }`}
            >
              <Check className={`h-3 w-3 ${practiced ? "stroke-[3]" : "opacity-60"}`} />
              <span>{practiced ? "Practiced" : "Done"}</span>
            </button>
          )}
        </div>
      </div>

      <div className={`text-[0.96rem] leading-relaxed text-foreground ${fadedCls}`}>
        <SafeLatex>{question.text}</SafeLatex>
      </div>

      {question.code && (
        <pre
          className={`mt-4 overflow-x-auto rounded-xl border border-border bg-muted p-4 font-mono text-[0.84rem] leading-relaxed text-foreground ${fadedCls}`}
        >
          <code>{question.code}</code>
        </pre>
      )}

      {question.images && question.images.length > 0 && (
        <div className={`mt-4 space-y-3 ${fadedCls}`}>
          {question.images.map((img, i) => (
            <figure
              key={`${question.id}-img-${i}`}
              className="overflow-hidden rounded-xl border border-border bg-white p-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(img.src)}
                alt={img.alt}
                loading="lazy"
                className="mx-auto max-h-[420px] w-auto max-w-full rounded object-contain"
              />
              {img.caption && (
                <figcaption className="mt-2 text-center text-xs text-zinc-600">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {sampleAnswer && (
        <div className={`mt-4 print:hidden ${fadedCls}`}>
          <button
            type="button"
            onClick={() => setShowAnswer((v) => !v)}
            aria-expanded={showAnswer}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              showAnswer
                ? "border-accent/50 bg-accent/10 text-accent"
                : "border-border bg-muted/50 text-foreground hover:border-accent/50 hover:text-accent"
            }`}
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                showAnswer ? "rotate-0" : "-rotate-90"
              }`}
            />
            <span>{showAnswer ? "Hide Sample Answer" : "Sample Answer"}</span>
          </button>

          {showAnswer && (
            <div className="mt-3 rounded-xl border border-border bg-muted/45 p-4 text-[0.92rem] leading-relaxed text-foreground">
              <div className="mb-2 flex items-center gap-2 border-b border-border/70 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                <span className="text-accent">Sample Answer</span>
              </div>
              <SafeLatex>{sampleAnswer}</SafeLatex>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
