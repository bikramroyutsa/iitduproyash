# Agent Instructions: Adding Questions to IITDU Proyash

Follow these exact steps when a contributor asks you to add exam questions (PDFs or photos) to this repository.

## 1. Read the Schema & Existing Data

- Check `lib/types.ts` for `Course`, `TopicGroup`, `Question`, `QuestionImage`, and `ExamType`.
- Check `data/semesters.ts` to find the target semester (`sem-1` through `sem-8`).
- If the course already exists under `data/sem<N>/<course>.ts`, read it first so you reuse existing topic IDs and match the tone/grouping.

## 2. Inspect Source Files Visually

- Render every PDF page to PNG (e.g. with PyMuPDF/`pymupdf` or `pdftoppm`, ~1600px wide) in a temporary folder outside the repo.
- Read **every page** visually — do not rely on OCR alone, because scanned papers, math matrices, grammars, and page orders are often scrambled.
- Extract for every question:
  - **Exact wording** (preserve sub-parts `i.`, `ii.`, `(a)`, `(b)`).
  - **Math / formulas / matrices / grammars** in LaTeX (`$...$`, `$$...$$`).
  - **Tables** (DFA transition tables, frequency tables, knapsack tables) as Markdown tables.
  - **Code / pseudocode** in the question's `code` field (not inline prose).
  - **Metadata**:
    - `year`: numeric exam year (e.g. `2023`, `2024`, `2025`, `2026`).
    - `batch`: exact batch string matching the repo convention (`"14 Batch"`, `"15 Batch"`, `"16 Batch"`, `"17 Batch"`, etc.).
    - `exam`: `"Final"` or `"Midterm"`.
    - `marks`: number (`4`, `1.5`) or split string (`"3+4"`).
    - `originalRef`: question label from the paper (e.g. `"1(a)"`, `"Mid-2 1(b)"`).

## 3. Crop Diagrams & Images

- For any question that includes a graph, automaton, plot, topology, or grid:
  - Crop **only the diagram** tightly (no stray question text from above/below, no clipped labels).
  - Keep width `<= 1000–1100px`, save as optimized PNG in `public/images/`.
  - Use a descriptive kebab-case filename: `<course>-<year>-<exam?>-q<num>-<slug>.png` (e.g. `toc-2026-mid-q1c-dfa.png`).
  - Visually inspect every cropped image to confirm nothing is clipped.
  - If an identical diagram already exists in `public/images/`, reuse that path instead of duplicating it.
  - Attach via:
    ```ts
    images: [{ src: "/images/<filename>.png", alt: "<concise description>" }]
    ```

## 4. Group & Place Questions

- Group similar questions together under the right `TopicGroup` in `data/sem<N>/<course>.ts`.
- Create a new `TopicGroup` only when a question genuinely belongs to a topic that doesn't exist yet.
- For a **brand-new course**:
  - Create `data/sem<N>/<slug>.ts` exporting `<name>Course: Course`.
  - If it is from an older/different syllabus, set `badge: "Not in current syllabus"`.
  - Register it in `data/semesters.ts` (and set `available: true` on the semester if it wasn't live yet).
- Give every question a unique `id`: `<coursePrefix>-<year>-<exam?>-<ref>` (e.g. `algo-2026-mid1-1a`).

## 5. Do Not Change Unrelated UI

- Keep edits scoped to `data/`, `public/images/`, and `data/semesters.ts` unless the contributor specifically asks for UI changes.
- Preserve existing formatting:
  - Use `**bold**` and `*italic*` sparingly where the paper emphasizes text.
  - Escape literal dollar signs (`\$`) in currency prose so KaTeX doesn't treat them as math.

## 6. Verify Before Finishing

1. Confirm every image path referenced in `data/` exists in `public/images/`.
2. Confirm every question has a unique `id`, valid `year`, matching `batch`, and accurate `marks`.
3. Run the static build:
   ```bash
   npm run build
   ```
   It must exit `0` with zero TypeScript or Next.js errors.
4. Commit the changes cleanly with a descriptive message (e.g. `feat: add <Batch> (<Year>) <Course> questions`).
