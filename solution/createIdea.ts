/**
 * Solution — Challenge 3
 * Copy the body of createIdea into: functions/src/index.ts
 */
import { FieldValue, getFirestore } from "firebase-admin/firestore"
import { onCall, HttpsError } from "firebase-functions/v2/https"

const db = getFirestore()

export const createIdea = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in to submit an idea.")
  }

  const title = String(request.data?.title ?? "").trim()
  const description = String(request.data?.description ?? "").trim()

  if (!title || !description) {
    throw new HttpsError(
      "invalid-argument",
      "Both title and description are required."
    )
  }

  const ref = await db.collection("ideas").add({
    title,
    description,
    authorUid: request.auth.uid,
    createdAt: FieldValue.serverTimestamp(),
  })

  return { id: ref.id }
})
