import { httpsCallable } from "firebase/functions"
import { functions } from "./firebase"

export type CreateIdeaInput = {
  title: string
  description: string
}

export type CreateIdeaResult = {
  id: string
}

/**
 * Calls the `createIdea` Cloud Function.
 * Pattern matches CruzHacks website `src/utils/apis/cloudFunctions.ts`.
 */
export async function createIdea(
  input: CreateIdeaInput
): Promise<CreateIdeaResult> {
  // TODO(challenge-4): Call the callable function and return its data.
  //
  //   const callable = httpsCallable<CreateIdeaInput, CreateIdeaResult>(
  //     functions,
  //     "createIdea"
  //   )
  //   const result = await callable(input)
  //   return result.data
  //
  // Docs: https://firebase.google.com/docs/functions/callable#call_the_function

  void httpsCallable
  void functions
  void input

  throw new Error(
    "TODO(challenge-4): implement createIdea in web/src/utils/api.ts"
  )
}
