import { initializeApp } from "firebase-admin/app"
import { getFirestore, FieldValue } from "firebase-admin/firestore"
import { onCall, HttpsError } from "firebase-functions/v2/https"
import { setGlobalOptions } from "firebase-functions/v2"

initializeApp()
setGlobalOptions({ region: "us-central1" })

const db = getFirestore()

/**
 * Callable Cloud Function: createIdea
 *
 * Mirrors how the CruzHacks live site talks to Cloud Functions
 * (see website `src/utils/apis/cloudFunctions.ts`).
 *
 * Expected input: { title: string, description: string }
 * Writes a doc to the `ideas` collection and returns { id }.
 */
export const createIdea = onCall(async (request) => {
  // Require a signed-in user (Auth emulator works the same way)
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

  // TODO(challenge-3): Write the idea to Firestore.
  //
  // Create a document in the `ideas` collection with:
  //   - title
  //   - description
  //   - authorUid: request.auth.uid
  //   - createdAt: FieldValue.serverTimestamp()
  //
  // Return { id: <newDocId> }.
  //
  // Hints:
  //   const ref = await db.collection("ideas").add({ ... })
  //   return { id: ref.id }
  //
  // Docs: https://firebase.google.com/docs/firestore/manage-data/add-data

  void db
  void FieldValue
  void title
  void description

  throw new HttpsError(
    "unimplemented",
    "TODO(challenge-3): implement createIdea in functions/src/index.ts"
  )
})
