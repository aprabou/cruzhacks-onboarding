/**
 * TODO(challenge-1): Build a simple About page.
 *
 * Requirements:
 * - Route `/about` should render this component (already wired in App.tsx)
 * - Include a page title (e.g. "About this challenge")
 * - One short paragraph explaining that this repo mirrors the CruzHacks stack
 * - Style it with Tailwind (use existing theme colors: ink, tide, coral, foam)
 *
 * When done, remove this placeholder.
 */
export function AboutPage() {
  return (
    <div className="rounded-md border border-dashed border-ink/30 bg-white/50 p-8">
      <p className="font-semibold text-coral">TODO(challenge-1)</p>
      <p className="mt-2 text-ink/70">
        Replace this placeholder with a real About page in{" "}
        <code className="text-sm">web/src/pages/AboutPage.tsx</code>.
      </p>
    </div>
  )
}
