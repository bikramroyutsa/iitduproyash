import katex from "katex";

const DELIMITERS = [
  { left: "$$", right: "$$", display: true },
  { left: "\\[", right: "\\]", display: true },
  { left: "\\(", right: "\\)", display: false },
  { left: "$", right: "$", display: false },
];

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function findEndOfMath(delimiter: string, text: string, startIndex: number): number {
  let index = startIndex;
  let braceLevel = 0;
  while (index < text.length) {
    const character = text[index];
    if (braceLevel <= 0 && text.startsWith(delimiter, index)) {
      return index;
    } else if (character === "\\") {
      index++;
    } else if (character === "{") {
      braceLevel++;
    } else if (character === "}") {
      braceLevel--;
    }
    index++;
  }
  return -1;
}

function esc(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*([^\n*](?:[^\n]*?[^\n*])?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\*])\*([^\n*](?:[^\n]*?[^\n*])?)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/`([^`\n]+)`/g, '<code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] border border-border">$1</code>');
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split("|").map((c) => c.trim());
}

function isTableSeparator(line: string): boolean {
  if (!line.includes("|") || !line.includes("-")) return false;
  const cells = splitTableRow(line);
  return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function cellAlign(sep: string): "left" | "center" | "right" {
  if (sep.startsWith(":") && sep.endsWith(":")) return "center";
  if (sep.endsWith(":")) return "right";
  return "left";
}

function renderTable(headerLine: string, sepLine: string, bodyLines: string[]): string {
  const headers = splitTableRow(headerLine);
  const aligns = splitTableRow(sepLine).map(cellAlign);
  const cols = Math.max(headers.length, aligns.length);
  const alignClass = (i: number) =>
    aligns[i] === "center" ? "text-center" : aligns[i] === "right" ? "text-right" : "text-left";

  const ths = Array.from({ length: cols }, (_, i) =>
    `<th class="border border-border px-3 py-1.5 font-semibold text-foreground ${alignClass(i)}">${renderInlineMarkup(headers[i] ?? "")}</th>`
  ).join("");

  const trs = bodyLines
    .map((row) => {
      const cells = splitTableRow(row);
      const tds = Array.from({ length: cols }, (_, i) =>
        `<td class="border border-border px-3 py-1.5 ${alignClass(i)}">${renderInlineMarkup(cells[i] ?? "")}</td>`
      ).join("");
      return `<tr>${tds}</tr>`;
    })
    .join("");

  return `<div class="my-3 overflow-x-auto"><table class="w-auto min-w-[260px] max-w-full border-collapse text-sm bg-card rounded-lg overflow-hidden"><thead><tr class="bg-muted">${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

export function renderLatexToHtml(rawInput: string): string {
  if (!rawInput) return "";
  if (!rawInput.includes("|")) return renderInlineMarkup(rawInput);

  const lines = rawInput.split("\n");
  const out: string[] = [];
  let buf: string[] = [];
  let i = 0;

  while (i < lines.length) {
    if (
      i + 1 < lines.length &&
      lines[i].includes("|") &&
      isTableSeparator(lines[i + 1]) &&
      splitTableRow(lines[i]).length >= 2
    ) {
      if (buf.length > 0) {
        const chunk = buf.join("\n").replace(/\n+$/, "");
        if (chunk) out.push(renderInlineMarkup(chunk));
        buf = [];
      }
      const header = lines[i];
      const sep = lines[i + 1];
      i += 2;
      const body: string[] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        body.push(lines[i]);
        i++;
      }
      out.push(renderTable(header, sep, body));
      if (i < lines.length && lines[i].trim() === "") i++;
      continue;
    }
    buf.push(lines[i]);
    i++;
  }

  if (buf.length > 0) {
    const chunk = buf.join("\n");
    if (chunk) out.push(renderInlineMarkup(chunk));
  }
  return out.join("\n");
}

function renderInlineMarkup(rawInput: string): string {
  const mathTokens: string[] = [];
  let combined = "";
  let text = rawInput;

  // Protect inline `code` spans first so literal `$` inside backticks never opens math mode
  text = text.replace(/`([^`\n]+)`/g, (_, code: string) => {
    const token = `\u0000M${mathTokens.length}\u0000`;
    mathTokens.push(
      `<code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] border border-border">${escapeHtml(code)}</code>`
    );
    return token;
  });

  while (text.length > 0) {
    let best: { pos: number; delim: (typeof DELIMITERS)[number] } | null = null;
    for (const delim of DELIMITERS) {
      let pos = text.indexOf(delim.left);
      while (delim.left === "$" && pos > 0 && text[pos - 1] === "\\") {
        pos = text.indexOf(delim.left, pos + 1);
      }
      if (pos !== -1 && (best === null || pos < best.pos)) {
        best = { pos, delim };
      }
    }

    if (!best) {
      combined += text;
      break;
    }

    const { pos, delim } = best;
    const end = findEndOfMath(delim.right, text, pos + delim.left.length);
    if (end === -1) {
      combined += text;
      break;
    }

    combined += text.slice(0, pos);
    const math = text.slice(pos + delim.left.length, end);
    let rendered: string;
    try {
      rendered = katex.renderToString(math.trim(), {
        displayMode: delim.display,
        throwOnError: false,
        strict: "ignore",
      });
    } catch {
      rendered = escapeHtml(text.slice(pos, end + delim.right.length));
    }
    const token = `\u0000M${mathTokens.length}\u0000`;
    mathTokens.push(rendered);
    combined += token;
    text = text.slice(end + delim.right.length);
  }

  let html = esc(combined);
  if (mathTokens.length > 0) {
    html = html.replace(/\u0000M(\d+)\u0000/g, (_, idx) => mathTokens[Number(idx)] ?? "");
  }
  return html;
}

export default function SafeLatex({
  children,
  className,
}: {
  children?: string | null;
  className?: string;
}) {
  return (
    <span
      className={className ? `__Latex__ ${className}` : "__Latex__"}
      dangerouslySetInnerHTML={{ __html: renderLatexToHtml(children ?? "") }}
    />
  );
}
