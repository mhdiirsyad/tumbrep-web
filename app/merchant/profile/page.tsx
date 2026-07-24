import LogoutButton from "@/components/app/logout-button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { logout } from "@/lib/actions/auth.action";
import { checkUserStore, getProfile } from "@/lib/actions/store.action";
import { Cross, CrossIcon, VerifiedIcon, X } from "lucide-react";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const {isAuth, user} = await checkUserStore()

    if(!isAuth) {
        redirect('/auth/login')
    }

    const {owner, store} = await getProfile()

    return (
        <Card className="flex flex-col gap-4">
            <CardHeader className="flex flex-row items-center justify-center">
                <CardTitle className="text-xl font-bold">Profile</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 items-center justify-center">
                <Avatar className="w-24 h-24">
                    <AvatarImage src={store?.profile || 'default.png'} alt="Profile"/>
                </Avatar>
                <div className="flex flex-row flex-wrap items-center justify-center gap-2">
                    <p className="font-semibold text-xl">{store?.name}</p>
                    <Badge className={`${store?.is_verified ? 'bg-primary' : 'bg-error'}`}>
                        {store?.is_verified ? (
                            <div className="flex flex-row gap-2">
                                <VerifiedIcon className="w-4 h-4" data-icon="inline-start"/>
                                Verified
                            </div>
                        ) : (
                            <div className="flex flex-row gap-2">
                                <X className="w-4 h-4"/>
                                Not Verified
                            </div>
                        )}
                    </Badge>
                </div>
                <p><strong>Pemilik:</strong> {user?.user_metadata.full_name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
            </CardContent>
            <CardFooter className="w-full flex flex-row items-center justify-end">
                <LogoutButton/>
            </CardFooter>
        </Card>
    )
}