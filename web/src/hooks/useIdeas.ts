import { useQuery } from "@tanstack/react-query"
import { collection, getDocs, orderBy, query } from "firebase/firestore"
import { db } from "../utils/firebase"

export type Idea = {
  id: string
  title: string
  description: string
  authorUid: string
  createdAt?: { seconds: number } | null
}

async function fetchIdeas(): Promise<Idea[]> {
  const q = query(collection(db, "ideas"), orderBy("createdAt", "desc"))
  const snap = await getDocs(q)
  return snap.docs.map((doc) => {
    const data = doc.data()
    return {
      id: doc.id,
      title: String(data.title ?? ""),
      description: String(data.description ?? ""),
      authorUid: String(data.authorUid ?? ""),
      createdAt: data.createdAt ?? null,
    }
  })
}

/** Example TanStack Query hook — same pattern as CruzHacks portal hooks. */
export function useIdeas() {
  return useQuery({
    queryKey: ["ideas"],
    queryFn: fetchIdeas,
  })
}
