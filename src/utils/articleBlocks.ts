/**
 * Article bodies are stored as an array of strings. Most are plain paragraphs,
 * but a piece written to the article brief needs real structure — subheadings,
 * lists and a comparison table — so a handful of light markers are read here:
 *
 *   `## Heading`            → <h2>
 *   `### Heading`           → <h3>
 *   lines all `- item`      → <ul>
 *   lines all `1. item`     → <ol>
 *   lines all `| a | b |`   → <table>, first row is the header
 *
 * Anything else is a paragraph, exactly as before, so older articles render
 * unchanged. Inside any text `[label](/path)` becomes a link — only to a path
 * on this site, never an outside address.
 */

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] };

export type InlinePart = { text: string; href?: string };

function cells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

export function parseArticleBlock(raw: string, index = 0): ArticleBlock {
  if (raw.startsWith('### ')) return { type: 'h3', text: raw.slice(4).trim() };
  if (raw.startsWith('## ')) {
    const text = raw.slice(3).trim();
    return { type: 'h2', text, id: `s${index + 1}` };
  }
  const lines = raw.split('\n').map((line) => line.trim()).filter(Boolean);
  if (lines.length > 0 && lines.every((line) => line.startsWith('- '))) {
    return { type: 'ul', items: lines.map((line) => line.slice(2).trim()) };
  }
  if (lines.length > 0 && lines.every((line) => /^\d+\.\s/.test(line))) {
    return { type: 'ol', items: lines.map((line) => line.replace(/^\d+\.\s+/, '')) };
  }
  if (lines.length > 1 && lines.every((line) => line.startsWith('|'))) {
    const rows = lines.filter((line) => !/^\|[\s:|-]+\|?$/.test(line)).map(cells);
    return { type: 'table', head: rows[0], rows: rows.slice(1) };
  }
  return { type: 'p', text: raw };
}

export function parseArticleBody(body: string[]): ArticleBlock[] {
  return body.map((raw, index) => parseArticleBlock(raw, index));
}

/**
 * Where an ad goes inside an article: after the opening paragraphs, never
 * between a heading (or a line ending in a colon) and what it introduces, and
 * not right next to the map. Returns -1 when the piece is too short.
 */
export function adPosition(body: string[], mapAt = -1): number {
  for (let i = 2; i < body.length; i += 1) {
    const before = body[i - 1].trim();
    if (i === mapAt || before.startsWith('#') || before.endsWith(':')) continue;
    return i;
  }
  return -1;
}

/** Splits text into plain runs and internal links. */
export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  const pattern = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[1], href: match[2] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** Plain text of a block, links reduced to their labels — for counts and excerpts. */
export function plainText(text: string): string {
  return parseInline(text).map((part) => part.text).join('');
}
