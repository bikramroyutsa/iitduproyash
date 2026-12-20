# IITDU Proyash

Static previous-year question bank for **BSSE students at the Institute of Information Technology (IIT), University of Dhaka**.

No database — all questions, metadata, and cropped diagrams live directly in this repo.

## Want to add questions?

1. **Fork** this repository.
2. Open it with your coding agent (Antigravity, Claude Code, Codex, Cursor, etc.).
3. Give the agent your question PDFs or photos and tell it to follow **[CONTRIBUTING_AGENT.md](./CONTRIBUTING_AGENT.md)**.
4. Open a **Pull Request** once the build passes.

## Local Development

```bash
npm install
npm run dev
```

## Static Export

```bash
npm run build
```

Outputs a fully static site to `out/`.
