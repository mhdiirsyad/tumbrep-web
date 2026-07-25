import SignInForm from "@/components/app/signin-form";
import { requireAuth } from "@/lib/auth/check-role";

export default async function SignInPage() {
    // await requireAuth(['guest'])
    return (
        <SignInForm />
    )
}