// Sets the given words in bold, matching whole words only
export default function Highlight({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return text
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = text.split(new RegExp(`(?<![\\w-])(${escaped.join('|')})(?![\\w-])`))
  // split with a capture group puts the matches at the odd positions
  return parts.map((part, i) =>
    i % 2 ? (
      <b key={i} className="font-extrabold text-(--k)">
        {part}
      </b>
    ) : (
      part
    ),
  )
}
