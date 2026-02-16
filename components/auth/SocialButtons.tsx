import { Button } from "../ui/button";
import { Icons } from "../global/icons";
import { signIn } from "@/lib/auth-client";

export default function SocialButtons() {
    const signInWithSocials = async (provider: "google" | "github") => {
        await signIn.social({
            provider: provider
        })
    }

    return (
        <div className="mt-6 grid grid-cols-2 gap-3">
            <Button onClick={() => signInWithSocials("google")} type="button" variant="outline">
              <Icons.google />
              <span>Google</span>
            </Button>
            <Button onClick={() => signInWithSocials("github")} type="button" variant="outline">
              <Icons.gitHub />
              <span>Github</span>
            </Button>
        </div>
    )
}