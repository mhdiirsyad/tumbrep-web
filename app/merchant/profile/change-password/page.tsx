import ChangePasswordForm from "@/components/app/form/change-password-form"
import { checkUserStore } from "@/lib/actions/store.action"
import { redirect } from "next/navigation"

export default async function UpdateProfilePage() {
    const {isAuth, user} = await checkUserStore()

    if(!isAuth) {
        redirect('/auth/sign-in')
    }

    // const {owner, store} = await getProfile()

    return (
        <ChangePasswordForm />
    )
}