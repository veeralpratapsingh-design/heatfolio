const ITEMS = [
  ["Does the graph update automatically?", "Yes. The live link, HTML and Markdown embeds refresh from GitHub about every 6 hours. GitHub README images pass through GitHub’s own proxy, so they can lag a little longer."],
  ["Is it free?", "Yes. Heatfolio has no accounts, no watermark and no usage fee."],
  ["Will it work inside a PDF resume?", "Yes. Download a 2x or 4x PNG, place it in your resume and link it to your GitHub profile."],
  ["Do you need access to my GitHub account?", "No. Heatfolio reads only the contribution counts that are public on your profile. Private contributions appear only if you show them on your profile."],
  ["Can I match the colours to my personal site?", "Yes. Start from any of the 8 themes, or enter your own hex colours for the background and every level."],
  ["Will it work on LinkedIn or in an email signature?", "Use the PNG download there. Those places often block live images."],
] as const;

export function Faq() {
  return (
    <div className="divide-y divide-[var(--border-strong)] rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-1)]">
      {ITEMS.map(([question, answer], i) => (
        <details key={question} open={i === 0} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
            {question}
            <span aria-hidden className="text-[var(--text-muted)] transition-transform duration-150 group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-[var(--text-muted)]">{answer}</p>
        </details>
      ))}
    </div>
  );
}
