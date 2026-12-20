"use client";

import type { Question } from "@/lib/types";
import SafeLatex from "./SafeLatex";
import { Calendar, Award, Check } from "lucide-react";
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
}: {
  question: Question;
  index: number;
  practiced?: boolean;
  onTogglePracticed?: (id: string) => void;
}) {
  const isMidterm = question.exam === "Midterm";
  const fadedCls = practiced
    ? "opacity-50 grayscale transition-opacity duration-200 group-hover:opacity-75 print:opacity-100 print:grayscale-0"
    : "";

  return (
    <article
      className={`rounded-2xl border p-5 sm:p-6 print:break-inside-avoid print:border-zinc-300 print:bg-white print:shadow-none ${
        practiced
          ? "group border-border/70 bg-muted/70 shadow-none"
          : "group border-border bg-card shadow-xs"
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className={`flex flex-wrap items-center gap-2 ${fadedCls}`}>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-lg bg-muted px-2 text-xs font-bold text-foreground">
            {index + 1}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-tag-teal-bg px-2.5 py-0.5 text-xs font-semibold text-tag-teal-text">
            <Calendar className="h-3 w-3" />
            {question.year}
          </span>
          <span className="inline-flex items-center rounded-full bg-landing-lime px-2.5 py-0.5 text-xs font-bold text-landing-lime-foreground">
            {question.batch}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isMidterm
                ? "bg-tag-amber-bg text-tag-amber-text"
                : "bg-tag-blue-bg text-tag-blue-text"
            }`}
          >
            {question.exam}
          </span>
          {question.originalRef && (
            <span className="text-xs font-medium text-muted-foreground">
              · Q{question.originalRef}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {question.marks !== undefined && (
            <span
              className={`inline-flex items-center gap-1 rounded-full bg-tag-violet-bg px-2.5 py-0.5 text-xs font-semibold text-tag-violet-text ${fadedCls}`}
            >
              <Award className="h-3 w-3" />
              {formatMarks(question.marks)}
            </span>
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

      <div className={`font-serif text-[1.05rem] leading-relaxed text-foreground ${fadedCls}`}>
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
    </article>
  );
}
