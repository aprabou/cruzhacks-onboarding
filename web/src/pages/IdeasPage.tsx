import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { useQueryClient } from "@tanstack/react-query"
import { useAuth } from "../context/AuthContext"
import { useIdeas } from "../hooks/useIdeas"
import { createIdea } from "../utils/api"

export function IdeasPage() {
  const { user } = useAuth()
  const { data: ideas, isLoading, error, refetch } = useIdeas()
  const queryClient = useQueryClient()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitError(null)
    setPending(true)
    try {
      await createIdea({ title, description })
      setTitle("")
      setDescription("")
      await queryClient.invalidateQueries({ queryKey: ["ideas"] })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Submit failed")
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="space-y-10">
      <section>
        <h1 className="font-display text-4xl font-bold text-ink">
          Hackathon ideas board
        </h1>
        <p className="mt-3 max-w-xl text-lg text-ink/70">
          A tiny stand-in for the CruzHacks portal: Auth, Firestore, Cloud
          Functions, and React Query — without the full production surface.
        </p>
      </section>

      <section className="rounded-lg bg-white/70 p-6 shadow-sm ring-1 ring-ink/5">
        <h2 className="font-display text-xl font-semibold">Submit an idea</h2>
        {!user ? (
          <p className="mt-3 text-ink/70">
            <Link to="/login" className="font-semibold text-tide underline">
              Log in
            </Link>{" "}
            first (challenge 2), then wire up createIdea (challenges 3–4).
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-4 space-y-3">
            <input
              required
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border border-ink/20 px-3 py-2"
            />
            <textarea
              required
              placeholder="Description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-md border border-ink/20 px-3 py-2"
            />
            {submitError && (
              <p className="text-sm text-coral">{submitError}</p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-coral px-4 py-2 font-semibold text-white disabled:opacity-60"
            >
              {pending ? "Submitting…" : "Submit idea"}
            </button>
          </form>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">Ideas</h2>
          <button
            type="button"
            onClick={() => void refetch()}
            className="text-sm font-semibold text-tide"
          >
            Refresh
          </button>
        </div>

        {isLoading && <p className="text-ink/60">Loading ideas…</p>}
        {error && (
          <p className="text-sm text-coral">
            Could not load ideas. Are emulators running?{" "}
            {(error as Error).message}
          </p>
        )}
        {!isLoading && ideas?.length === 0 && (
          <p className="text-ink/60">
            No ideas yet. Finish challenges 3–4, then submit one.
          </p>
        )}
        <ul className="space-y-3">
          {ideas?.map((idea) => (
            <li
              key={idea.id}
              className="rounded-lg bg-white/80 p-4 ring-1 ring-ink/5"
            >
              <h3 className="font-semibold text-ink">{idea.title}</h3>
              <p className="mt-1 text-ink/70">{idea.description}</p>
              <p className="mt-2 text-xs text-ink/40">
                by {idea.authorUid.slice(0, 8)}…
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
