import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth"
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import { auth } from "../utils/firebase"

type AuthContextValue = {
  user: User | null
  loading: boolean
  signUp: (email: string, password: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  logOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    return onAuthStateChanged(auth, (next) => {
      setUser(next)
      setLoading(false)
    })
  }, [])

  const value: AuthContextValue = {
    user,
    loading,
    // TODO(challenge-2): implement these three helpers using Firebase Auth.
    // Use createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut
    // from firebase/auth with the shared `auth` instance.
    async signUp(_email, _password) {
      void createUserWithEmailAndPassword
      void auth
      throw new Error(
        "TODO(challenge-2): implement signUp in web/src/context/AuthContext.tsx"
      )
    },
    async signIn(_email, _password) {
      void signInWithEmailAndPassword
      throw new Error(
        "TODO(challenge-2): implement signIn in web/src/context/AuthContext.tsx"
      )
    },
    async logOut() {
      void signOut
      throw new Error(
        "TODO(challenge-2): implement logOut in web/src/context/AuthContext.tsx"
      )
    },
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
