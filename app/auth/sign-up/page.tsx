import SignUpForm from "@/components/app/signup-form"
import { requireAuth } from "@/lib/auth/check-role"

export default async function SignUpPage() {
    // await requireAuth(['guest'])

    return (
      <SignUpForm />
    )
}