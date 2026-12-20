# IITDU Proyash — BSSE Question Bank

Static previous-year question bank for **BSSE students at the Institute of Information Technology (IIT), University of Dhaka**, styled after Proyash.

No database required — all questions, metadata (year, batch, exam type, marks), and cropped diagrams live right in this repository.

## Structure

- `/` — Semesters (8 total in `data/semesters.ts`; currently showing **3rd Semester / 2-1**)
- `/sem-3` — Courses in 3rd Semester
  - `CSE 2115` — Introduction to Algorithm (2024 Final, 2025 Final, 2025 2nd Midterm)
  - `CSE 2111` — Computer Networks (2024 Final, 2025 Final)
  - `SE 2112` — Theory of Computing (2024 Final, 2025 Final)
  - `MATH 2116` — Linear Algebra (2024 Final, 2025 Final)
  - `BUS 2117` — Business Communication (2024 Final, 2025 Final)
- `/sem-3/[course]` — Topic-grouped questions with KaTeX math, tables, code blocks, and diagram screenshots

## Development

```bash
npm install
npm run dev
```

## Static Build

```bash
npm run build
```

Exports a fully static site into `out/` (configured with `output: "export"` in `next.config.ts`). Can be deployed directly to GitHub Pages, Vercel, Cloudflare Pages, or Netlify.

## Adding More Semesters or Questions

1. Add a course data file under `data/semX/<course>.ts` following `Course` in `lib/types.ts`.
2. Place cropped diagram images in `public/images/` and reference them as `/images/<file>.png`.
3. Enable the semester (`available: true`) and attach its courses in `data/semesters.ts`.
