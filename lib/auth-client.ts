import { createAuthClient } from "better-auth/react" 

export const { signIn, signUp, useSession, signOut } = createAuthClient({
/*     baseURL: "http://localhost:3000" */
})

export const signInWithSocials = async (provider: "google" | "github") => {
    await signIn.social({
        provider: provider
    })
}