// Dictionary strings mark the release month with brackets ("2027년 [1월] 출시")
// so each language can place it anywhere while only that part gets emphasised.
export default function MonthText({ text }) {
  return text
    .split(/\[(.+?)\]/)
    .map((part, i) => (i % 2 ? <span key={i} className="release-month">{part}</span> : part))
}
