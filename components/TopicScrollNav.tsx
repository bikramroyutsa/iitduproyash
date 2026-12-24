"use client";

import { useEffect, useState } from "react";

export interface ScrollNavTopic {
  id: string;
  title: string;
  count: number;
}

export default function TopicScrollNav({
  topics,
  onSelectTopic,
}: {
  topics: ScrollNavTopic[];
  onSelectTopic: (topicId: string) => void;
}) {
  const [activeId, setActiveId] = useState<string>(topics[0]?.id ?? "");

  useEffect(() => {
    if (topics.length === 0) return;

    let ticking = false;
    const updateActive = () => {
      ticking = false;
      const offset = 160;
      let current = topics[0].id;
      for (const topic of topics) {
        const el = document.getElementById(topic.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = topic.id;
        }
      }
      // If near the very bottom of the page, highlight the last topic
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = topics[topics.length - 1].id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [topics]);

  if (topics.length < 2) return null;

  const handleJump = (topicId: string) => {
    setActiveId(topicId);
    onSelectTopic(topicId);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(topicId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <nav
      aria-label="Topic quick scroll"
      className="print:hidden fixed right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-1 lg:flex"
    >
      {topics.map((topic) => {
        const isActive = topic.id === activeId;
        return (
          <button
            key={topic.id}
            type="button"
            onClick={() => handleJump(topic.id)}
            aria-label={`Jump to ${topic.title}`}
            aria-current={isActive ? "location" : undefined}
            className="group relative flex items-center justify-end py-1.5 pl-4 cursor-pointer"
          >
            {/* Hover tooltip on the left (absolute so it doesn't widen the nav hit area) */}
            <span className="pointer-events-none absolute right-full mr-3 max-w-[240px] truncate whitespace-nowrap rounded-lg border border-border bg-card/95 px-2.5 py-1 text-xs font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-all duration-150 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100">
              {topic.title}
              <span className="ml-1.5 text-muted-foreground">({topic.count})</span>
            </span>

            {/* Minimal tick indicator */}
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? "h-[3px] w-7 bg-accent shadow-[0_0_8px_color-mix(in_srgb,var(--accent)_55%,transparent)] dark:bg-white dark:shadow-[0_0_8px_rgba(255,255,255,0.55)]"
                  : "h-[2px] w-3.5 bg-foreground/25 group-hover:w-5 group-hover:bg-foreground/60 dark:bg-white/30 dark:group-hover:bg-white/75"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
