'use client'

import { useActionState } from "react"
import { updateProfile } from "@/lib/actions/auth.action"
import { Card } from "@/components/ui/card"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import Link from "next/link"

interface UpdateProfileFormProps {
    name: string
    email: string
}

export default function UpdateProfileForm({ name, email }: UpdateProfileFormProps) {
    const [, formAction, isPending] = useActionState(
        async (_prev: void, formData: FormData) => {
            const { success, error } = await updateProfile(formData)
            if (success) {
                toast.success('Profile berhasil diperbarui', { position: 'top-right' })
            }
            if (error) {
                toast.error(error, { position: 'top-right' })
            }
        },
        undefined,
    )

    return (
        <Card className="w-full max-w-lg mx-auto p-6">
            <form action={formAction}>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Perbarui Profile</FieldLegend>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="name">Nama</FieldLabel>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Nama Lengkap"
                                    defaultValue={name}
                                    required
                                />
                                <FieldDescription>Masukkan nama lengkap Anda.</FieldDescription>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Email"
                                    defaultValue={email}
                                    required
                                />
                                <FieldDescription className="mb-0.5">Masukkan alamat email Anda.</FieldDescription>
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                <Field orientation={"horizontal"}>
                    <Button type="submit" disabled={isPending}>
                        {isPending ? "Menyimpan..." : "Simpan"}
                    </Button>
                    <Button variant="outline">
                        <Link href="/merchant/profile">
                            Kembali
                        </Link>
                    </Button>
                </Field>
                </FieldGroup>
            </form>
        </Card>
    )
}