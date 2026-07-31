/**
 * Solution — Challenge 4
 * Copy into: web/src/utils/api.ts
 */
import { httpsCallable } from "firebase/functions"
import { functions } from "../utils/firebase"

export type CreateIdeaInput = {
  title: string
  description: string
}

export type CreateIdeaResult = {
  id: string
}

export async function createIdea(
  input: CreateIdeaInput
): Promise<CreateIdeaResult> {
  const callable = httpsCallable<CreateIdeaInput, CreateIdeaResult>(
    functions,
    "createIdea"
  )
  const result = await callable(input)
  return result.data
}
