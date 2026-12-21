import type { Course, TopicGroup } from "@/lib/types";
import { mergeDuplicateQuestions } from "@/lib/dedupe";
import SafeLatex from "./SafeLatex";
import { withBasePath } from "@/lib/asset";

export default function ExamPaperPrintView({
  course,
  topics,
  semesterTitle,
  selectedBatch,
}: {
  course: Course;
  topics: TopicGroup[];
  semesterTitle: string;
  selectedBatch: string;
}) {
  const mergedTopics = topics.map((t) => ({
    ...t,
    mergedQuestions: mergeDuplicateQuestions(t.questions),
  }));
  const totalUnique = mergedTopics.reduce(
    (sum, t) => sum + t.mergedQuestions.length,
    0
  );
  const batches = Array.from(
    new Set(topics.flatMap((t) => t.questions.map((q) => q.batch)))
  ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  return (
    <div className="exam-print hidden print:block">
      <table className="exam-layout-table w-full border-collapse">
        <thead>
          <tr>
            <td className="exam-spacer-top" />
          </tr>
        </thead>
        <tfoot>
          <tr>
            <td className="exam-spacer-bottom" />
          </tr>
        </tfoot>
        <tbody>
          <tr>
            <td className="exam-layout-body">
      {/* Authentic IIT, DU style exam paper header */}
      <header className="mb-4 text-center">
        <div className="text-[11pt] font-semibold leading-tight text-black">
          University of Dhaka
        </div>
        <div className="text-[12pt] font-bold leading-tight text-black">
          Institute of Information Technology
        </div>
        <div className="mt-0.5 text-[9.5pt] text-zinc-800">
          Bachelor of Science in Software Engineering (BSSE) · {semesterTitle}
        </div>
        <div className="mt-1 text-[11.5pt] font-bold text-black">
          {course.code}: {course.title}
        </div>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 text-[8.5pt] text-zinc-700">
          <span>
            {selectedBatch === "all"
              ? `Compiled Question Bank (${batches.join(", ")})`
              : `${selectedBatch} Question Set`}
          </span>
          <span>·</span>
          <span>Total Unique Questions: {totalUnique}</span>
        </div>

        {/* Classic double rule like IIT DU exam papers */}
        <div className="mt-2.5 border-t-[1.5px] border-black" />
        <div className="mt-[2px] flex items-center justify-between border-b border-black py-0.5 text-[7.5pt] font-semibold tracking-wider text-zinc-700 uppercase">
          <span>Professionalism</span>
          <span>Excellence</span>
          <span>Respect</span>
        </div>
      </header>

      {/* Topics & Questions in compact exam format */}
      <div className="space-y-4">
        {mergedTopics.map((topic, tIdx) => (
          <section key={topic.id} className="exam-topic">
            <h2 className="exam-topic-title mb-2 border-b border-zinc-800 pb-0.5 text-[10.5pt] font-bold text-black">
              {tIdx + 1}. {topic.title}
              <span className="ml-2 text-[8pt] font-normal text-zinc-600">
                ({topic.mergedQuestions.length}{" "}
                {topic.mergedQuestions.length === 1 ? "question" : "questions"})
              </span>
            </h2>

            <ol className="space-y-2.5">
              {topic.mergedQuestions.map((q, qIdx) => {
                const uniqueMarks = Array.from(
                  new Set(
                    q.occurrences
                      .filter((o) => o.marks !== undefined)
                      .map((o) => String(o.marks))
                  )
                );
                const marksLabel =
                  uniqueMarks.length > 0 ? `[${uniqueMarks.join(" / ")}]` : null;

                return (
                  <li
                    key={q.id}
                    className="exam-question flex items-start gap-2.5 border-b border-dotted border-zinc-300 pb-2 text-[9.5pt] leading-[1.4] text-black last:border-b-0"
                  >
                    <span className="w-5 shrink-0 font-bold tabular-nums">
                      {qIdx + 1}.
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="exam-q-text">
                        <SafeLatex>{q.text}</SafeLatex>
                      </div>

                      {q.code && (
                        <pre className="mt-1.5 overflow-hidden rounded border border-zinc-300 bg-zinc-50 px-2.5 py-1.5 font-mono text-[8pt] leading-[1.35] text-black whitespace-pre-wrap">
                          <code>{q.code}</code>
                        </pre>
                      )}

                      {q.images && q.images.length > 0 && (
                        <div className="mt-1.5 space-y-1.5">
                          {q.images.map((img, i) => (
                            <figure key={`${q.id}-print-img-${i}`} className="text-center">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={withBasePath(img.src)}
                                alt={img.alt}
                                className="mx-auto max-h-[165px] w-auto max-w-[82%] object-contain"
                              />
                            </figure>
                          ))}
                        </div>
                      )}

                      <div className="mt-1 text-[7.5pt] italic text-zinc-600">
                        [
                        {q.occurrences
                          .map(
                            (o) =>
                              `${o.year} · ${o.batch} · ${o.exam}${
                                o.originalRef ? ` · Q${o.originalRef}` : ""
                              }`
                          )
                          .join("  |  ")}
                        ]
                      </div>
                    </div>

                    {marksLabel && (
                      <span className="w-16 shrink-0 text-right text-[9pt] font-bold tabular-nums text-black">
                        {marksLabel}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
