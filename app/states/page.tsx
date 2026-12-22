import { notFound } from "next/navigation";
import { StatesDemo } from "@/components/site/StatesDemo";

// A checklist for testing. It exists only while developing, never in production.
export default function StatesPage() {
  if (process.env.NODE_ENV === "production") notFound();

  const rows = [
    ["Empty", "/editor", "Shows “Paste your GitHub URL to begin”."],
    ["Invalid input", "/editor", "Type “bad name!” and submit."],
    ["Loading", "/editor?user=octocat", "Shows “Fetching your contributions...” briefly."],
    ["Not found", "/editor?user=this-user-does-not-exist-9x7", "Shows “We couldn’t find that GitHub user”."],
    ["GitHub busy", "/api/graph/octocat.svg?format=json", "Turn off your internet, reload the editor, then select Try again."],
    ["Invalid setting", "/api/graph/octocat.svg?size=99", "The image shows a short message, with status 200."],
    ["Low activity", "/editor?user=this-is-a-new-account", "Use any account with under 50 contributions."],
    ["Page not found", "/no-such-page", "The 404 page."],
  ];

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <h1 className="text-3xl font-bold">States checklist (development only)</h1>
      <ul className="space-y-3">
        {rows.map(([name, href, note]) => (
          <li key={name} className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] p-4">
            <a href={href} className="font-medium text-[var(--accent-hf)] hover:underline">{name}</a>
            <p className="text-sm text-[var(--text-muted)]">{note}</p>
          </li>
        ))}
      </ul>
      <StatesDemo />
    </main>
  );
}
