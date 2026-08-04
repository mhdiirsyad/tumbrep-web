'use client'

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { updatePassword } from "@/lib/actions/auth.action"
import { Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { useActionState, useState } from "react"
import { toast } from "sonner"

export default function ChangePasswordForm() {
    const [showPassword, setShowPassword] = useState<boolean>(false)
    const [showCurrentPassword, setShowCurrentPassword] = useState<boolean>(false)

    const [, formAction, isPending] = useActionState(
        async (_prev: void, formData: FormData) => {
            const { success, error } = await updatePassword(formData)
            if(success) {
                toast.success('Kata sandi berhasil diperbarui', { position: 'top-right'})
            } else {
                toast.error(error || 'Terjadi kesalahan saat memperbarui kata sandi', { position: 'top-right' })
            }
        },
        undefined
    )
    return (
        <Card className="w-full max-w-lg mx-auto p-6">
            <form action={formAction}>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Ganti kata Sandi</FieldLegend>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="password">Kata Sandi Baru</FieldLabel>
                                <InputGroup>
                                    <InputGroupInput
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        placeholder="Kata Sandi Baru"
                                        minLength={6}
                                    />
                                    <InputGroupAddon onClick={() => setShowPassword(!showPassword)} align={"inline-end"}>
                                        {showPassword ? (
                                            <Eye className="w-5 h-5 cursor-pointer" />
                                        ) : (
                                            <EyeOff className="w-5 h-5 cursor-pointer" />
                                        )}
                                    </InputGroupAddon>
                                </InputGroup>
                                <FieldDescription>Masukkan kata sandi baru Anda. Kata sandi minimal 6 karakter.</FieldDescription>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="currentPassword">Kata Sandi Saat Ini</FieldLabel>
                                <InputGroup>
                                    <InputGroupInput
                                        type={showCurrentPassword ? "text" : "password"}
                                        id="currentPassword"
                                        name="currentPassword"
                                        placeholder="Kata Sandi Saat Ini"
                                        minLength={6}
                                    />
                                    <InputGroupAddon onClick={() => setShowCurrentPassword(!showCurrentPassword)} align={"inline-end"}>
                                        {showCurrentPassword ? (
                                            <Eye className="w-5 h-5 cursor-pointer" />
                                        ) : (
                                            <EyeOff className="w-5 h-5 cursor-pointer" />
                                        )}
                                    </InputGroupAddon>
                                </InputGroup>
                                <FieldDescription>Masukkan kata sandi saat ini Anda.</FieldDescription>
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