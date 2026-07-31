/**
 * Solution — Challenge 1
 * Copy into: web/src/pages/AboutPage.tsx
 */
export function AboutPage() {
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold text-ink">
        About this challenge
      </h1>
      <p className="max-w-xl text-lg text-ink/70">
        This mini app mirrors the CruzHacks engineering stack — React, TypeScript,
        Tailwind, and Firebase — so new maintainers can practice safely before
        touching the live website and Cloud Functions repos.
      </p>
      <p className="text-tide">
        When you finish, compare your work to the files in <code>solution/</code>.
      </p>
    </div>
  )
}
