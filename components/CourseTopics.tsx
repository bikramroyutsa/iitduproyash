"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import type { TopicGroup } from "@/lib/types";
import { usePracticed } from "@/lib/usePracticed";
import QuestionCard from "./QuestionCard";

export default function CourseTopics({ topics }: { topics: TopicGroup[] }) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const { practiced, togglePracticed } = usePracticed();

  const toggleTopic = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAndJump = (id: string) => {
    setCollapsed((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
  };

  return (
    <div className="space-y-8">
      {/* Topic jump links */}
      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => {
          const doneCount = topic.questions.filter((q) => practiced.has(q.id)).length;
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
                {topic.questions.length})
              </span>
            </a>
          );
        })}
      </div>

      {/* Collapsible topic sections */}
      <div className="space-y-8">
        {topics.map((topic) => {
          const isCollapsed = Boolean(collapsed[topic.id]);
          const doneCount = topic.questions.filter((q) => practiced.has(q.id)).length;
          const totalCount = topic.questions.length;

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

                <div className="flex shrink-0 items-center gap-2 pt-1">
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
                  {topic.questions.map((question, idx) => (
                    <QuestionCard
                      key={question.id}
                      question={question}
                      index={idx}
                      practiced={practiced.has(question.id)}
                      onTogglePracticed={togglePracticed}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
