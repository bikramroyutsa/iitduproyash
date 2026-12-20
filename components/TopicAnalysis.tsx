"use client";

import { useMemo, useState } from "react";
import { BarChart3, ChevronDown } from "lucide-react";
import type { TopicGroup } from "@/lib/types";

export function parseMarks(marks?: number | string): number {
  if (typeof marks === "number") return Number.isFinite(marks) ? marks : 0;
  if (typeof marks !== "string") return 0;
  // Supports "3+4" or "12"
  return marks
    .split("+")
    .map((part) => parseFloat(part.trim()))
    .filter((n) => Number.isFinite(n))
    .reduce((sum, n) => sum + n, 0);
}

export default function TopicAnalysis({
  topics,
  onSelectTopic,
}: {
  topics: TopicGroup[];
  onSelectTopic: (topicId: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const [metric, setMetric] = useState<"count" | "marks">("count");

  const stats = useMemo(() => {
    const items = topics.map((topic) => ({
      id: topic.id,
      title: topic.title,
      count: topic.questions.length,
      marks: topic.questions.reduce((sum, q) => sum + parseMarks(q.marks), 0),
    }));

    const totalCount = items.reduce((s, i) => s + i.count, 0);
    const totalMarks = items.reduce((s, i) => s + i.marks, 0);
    const maxCount = Math.max(1, ...items.map((i) => i.count));
    const maxMarks = Math.max(1, ...items.map((i) => i.marks));

    const sorted = [...items].sort((a, b) =>
      metric === "count" ? b.count - a.count || b.marks - a.marks : b.marks - a.marks || b.count - a.count
    );

    return { sorted, totalCount, totalMarks, maxCount, maxMarks };
  }, [topics, metric]);

  if (topics.length === 0) return null;

  return (
    <div className="rounded-2xl border border-border bg-card shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex items-center gap-2 text-left cursor-pointer"
        >
          <BarChart3 className="h-4 w-4 text-accent" />
          <span className="text-sm font-bold text-foreground">Topic Analysis</span>
          <span className="text-xs font-medium text-muted-foreground">
            {stats.totalCount} Qs · {stats.totalMarks} marks
          </span>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
              open ? "rotate-0" : "-rotate-90"
            }`}
          />
        </button>

        {open && (
          <div className="inline-flex rounded-xl border border-border bg-muted p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMetric("count")}
              aria-pressed={metric === "count"}
              className={`rounded-lg px-2.5 py-1 cursor-pointer ${
                metric === "count"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Frequency
            </button>
            <button
              type="button"
              onClick={() => setMetric("marks")}
              aria-pressed={metric === "marks"}
              className={`rounded-lg px-2.5 py-1 cursor-pointer ${
                metric === "marks"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Marks
            </button>
          </div>
        )}
      </div>

      {open && (
        <div className="space-y-3 border-t border-border px-5 py-4">
          {stats.sorted.map((item) => {
            const value = metric === "count" ? item.count : item.marks;
            const max = metric === "count" ? stats.maxCount : stats.maxMarks;
            const pct = Math.max(4, Math.round((value / max) * 100));

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => onSelectTopic(item.id)}
                className="group block space-y-1"
              >
                <div className="flex items-baseline justify-between gap-3 text-xs">
                  <span className="truncate font-medium text-foreground group-hover:text-accent">
                    {item.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-muted-foreground">
                    {metric === "count" ? (
                      <>
                        <span className="text-foreground">{item.count}</span>{" "}
                        {item.count === 1 ? "Q" : "Qs"} · {item.marks}m
                      </>
                    ) : (
                      <>
                        <span className="text-foreground">{item.marks}</span> marks ·{" "}
                        {item.count} {item.count === 1 ? "Q" : "Qs"}
                      </>
                    )}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      metric === "count" ? "bg-accent" : "bg-warning"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
