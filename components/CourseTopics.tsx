"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Check, AlertTriangle } from "lucide-react";
import type { Course, TopicGroup } from "@/lib/types";
import { mergeDuplicateQuestions } from "@/lib/dedupe";
import { findSolution } from "@/data/sem3/solutions";
import { usePracticed } from "@/lib/usePracticed";
import { useStarred } from "@/lib/useStarred";
import QuestionCard from "./QuestionCard";
import TopicAnalysis from "./TopicAnalysis";
import TopicScrollNav from "./TopicScrollNav";
import ExamPaperPrintView from "./ExamPaperPrintView";
import { EXPAND_FOR_PRINT_EVENT } from "./ExportPdfButton";

export default function CourseTopics({
  course,
  semesterTitle,
  topics,
}: {
  course: Course;
  semesterTitle: string;
  topics: TopicGroup[];
}) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [selectedBatch, setSelectedBatch] = useState<string>("all");
  const { practiced, togglePracticed } = usePracticed();
  const { starred, toggleStarred } = useStarred();

  useEffect(() => {
    const expandAll = () => setCollapsed({});
    window.addEventListener(EXPAND_FOR_PRINT_EVENT, expandAll);
    window.addEventListener("beforeprint", expandAll);
    return () => {
      window.removeEventListener(EXPAND_FOR_PRINT_EVENT, expandAll);
      window.removeEventListener("beforeprint", expandAll);
    };
  }, []);

  // Derive available batches + counts from all raw occurrences
  const batchOptions = useMemo(() => {
    const counts = new Map<string, number>();
    let total = 0;
    for (const topic of topics) {
      for (const q of topic.questions) {
        total++;
        counts.set(q.batch, (counts.get(q.batch) ?? 0) + 1);
      }
    }
    const sorted = Array.from(counts.entries()).sort((a, b) =>
      a[0].localeCompare(b[0], undefined, { numeric: true })
    );
    return { total, batches: sorted };
  }, [topics]);

  // Raw filtered topics (preserves total occurrence counts for TopicAnalysis)
  const filteredRawTopics = useMemo(() => {
    if (selectedBatch === "all") return topics;
    return topics
      .map((topic) => ({
        ...topic,
        questions: topic.questions.filter((q) => q.batch === selectedBatch),
      }))
      .filter((topic) => topic.questions.length > 0);
  }, [topics, selectedBatch]);

  // Deduplicated topics for display (merges identical questions across batches/years)
  const displayTopics = useMemo(() => {
    return filteredRawTopics.map((topic) => ({
      ...topic,
      mergedQuestions: mergeDuplicateQuestions(topic.questions),
    }));
  }, [filteredRawTopics]);

  const toggleTopic = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAndJump = (id: string) => {
    setCollapsed((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
  };

  const hasSolutions = useMemo(
    () =>
      topics.some((topic) =>
        topic.questions.some((q) => Boolean(findSolution([q.id])))
      ),
    [topics]
  );

  return (
    <>
      <div className="space-y-8 print:hidden">
        {hasSolutions && (
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-2xl border border-tag-amber-text/20 bg-tag-amber-bg px-4 py-3 text-xs leading-relaxed text-tag-amber-text sm:text-sm"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong>Heads up:</strong> Sample answers are AI-generated and may contain mistakes. Always double-check them against your class notes, slides, and textbook.
            </p>
          </div>
        )}

        {/* Controls: Batch quick filter + Topic jump links */}
        <div className="space-y-4">
          {batchOptions.batches.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold text-muted-foreground">
                Batch:
              </span>
              <button
                type="button"
                onClick={() => setSelectedBatch("all")}
                aria-pressed={selectedBatch === "all"}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                  selectedBatch === "all"
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-card text-foreground hover:border-accent/50 hover:text-accent"
                }`}
              >
                <span>All</span>
                <span className="opacity-75">({batchOptions.total})</span>
              </button>
              {batchOptions.batches.map(([batch, count]) => {
                const active = selectedBatch === batch;
                return (
                  <button
                    key={batch}
                    type="button"
                    onClick={() => setSelectedBatch(batch)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                      active
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-card text-foreground hover:border-accent/50 hover:text-accent"
                    }`}
                  >
                    <span>{batch}</span>
                    <span className="opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>
          )}

          <TopicAnalysis topics={filteredRawTopics} onSelectTopic={expandAndJump} />

          <div className="flex flex-wrap gap-2">
            {displayTopics.map((topic) => {
              const doneCount = topic.mergedQuestions.filter((q) =>
                practiced.has(q.id)
              ).length;
              return (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  onClick={() => expandAndJump(topic.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground hover:border-accent/50 hover:text-accent"
                >
                  <span>{topic.title}</span>
                  <span className="text-muted-foreground">
                    ({doneCount > 0 ? `${doneCount}/` : ""}
                    {topic.mergedQuestions.length})
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Collapsible topic sections */}
        <div className="space-y-8">
          {displayTopics.map((topic) => {
            const isCollapsed = Boolean(collapsed[topic.id]);
            const doneCount = topic.mergedQuestions.filter((q) =>
              practiced.has(q.id)
            ).length;
            const totalCount = topic.mergedQuestions.length;

            return (
              <section key={topic.id} id={topic.id} className="scroll-mt-24">
                <button
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  aria-expanded={!isCollapsed}
                  className="group flex w-full items-start justify-between gap-4 border-b border-border pb-3 text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold tracking-tight text-foreground group-hover:text-accent sm:text-2xl">
                      {topic.title}
                    </h2>
                    {topic.description && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {topic.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2 pt-1 print:hidden">
                    {doneCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                        {doneCount}/{totalCount}
                      </span>
                    )}
                    <span className="text-xs font-semibold text-muted-foreground">
                      {totalCount} {totalCount === 1 ? "question" : "questions"}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground group-hover:border-accent/40 group-hover:text-accent">
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isCollapsed ? "-rotate-90" : "rotate-0"
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {!isCollapsed && (
                  <div className="mt-4 space-y-4">
                    {topic.mergedQuestions.map((question, idx) => (
                      <QuestionCard
                        key={question.id}
                        question={question}
                        index={idx}
                        practiced={practiced.has(question.id)}
                        onTogglePracticed={togglePracticed}
                        starred={starred.has(question.id)}
                        onToggleStarred={toggleStarred}
                        sampleAnswer={findSolution(
                          question.occurrences.map((o) => o.id)
                        )}
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* Minimal right-side quick scroll navigation for topics */}
      <TopicScrollNav
        topics={displayTopics.map((t) => ({
          id: t.id,
          title: t.title,
          count: t.mergedQuestions.length,
        }))}
        onSelectTopic={expandAndJump}
      />

      {/* Dedicated A4 exam-paper layout used only when printing/exporting PDF */}
      <ExamPaperPrintView
        course={course}
        topics={filteredRawTopics}
        semesterTitle={semesterTitle}
        selectedBatch={selectedBatch}
      />
    </>
  );
}
