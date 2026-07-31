/**
 * Solution — Challenge 2
 * Copy the signUp / signIn / logOut implementations into:
 * web/src/context/AuthContext.tsx
 */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth"
import { auth } from "../utils/firebase"

export const authHelpersSolution = {
  async signUp(email: string, password: string) {
    await createUserWithEmailAndPassword(auth, email, password)
  },
  async signIn(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email, password)
  },
  async logOut() {
    await signOut(auth)
  },
}
