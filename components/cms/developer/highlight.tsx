// Tiny syntax highlighter for the showcase snippets (HTML, JS, JSON, shell, Python). No library.
// Colours are tuned for the dark code panel; all clear 4.5:1 against #1B0B35.

export type CodeLanguage = "html" | "js" | "json" | "bash" | "python";

const C = {
  comment: "#B8AFCB",
  string: "#86EFAC",
  number: "#FCD34D",
  keyword: "#F0ABFC",
  tag: "#93C5FD",
  attr: "#C4B5FD",
  key: "#C4B5FD",
  plain: "#EDE9F7",
};

const KEYWORDS = /^(const|let|await|async|new|return|import|from|true|false|null|None|True|False|def|curl|function)$/;

/** Ordered alternatives; the first matching group decides the colour. */
const TOKEN = new RegExp(
  [
    String.raw`((?:^|(?<=\s))(?:\/\/|# )[^\n]*)`, // 1 comment: "//" or "# " at line start or after whitespace (so URLs are not comments)
    String.raw`("(?:\\.|[^"\\])*"(?=\s*:))`, // 2 JSON/obj key
    String.raw`("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\`(?:\\.|[^\`\\])*\`)`, // 3 string
    String.raw`(<\/?[a-zA-Z][\w-]*|\/?>)`, // 4 tag
    String.raw`(\b[a-zA-Z-]+(?==))`, // 5 attribute
    String.raw`(\b\d+(?:\.\d+)?\b)`, // 6 number
    String.raw`([A-Za-z_]\w*)`, // 7 word (keyword check)
  ].join("|"),
  "gm",
);

export function highlight(code: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of code.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(code.slice(last, idx));
    const [text, comment, key, str, tag, attr, num, word] = m;
    const color = comment
      ? C.comment
      : key
        ? C.key
        : str
          ? C.string
          : tag
            ? C.tag
            : attr
              ? C.attr
              : num
                ? C.number
                : word && KEYWORDS.test(word)
                  ? C.keyword
                  : null;
    out.push(color ? <span key={i++} style={{ color }}>{text}</span> : text);
    last = idx + text.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
