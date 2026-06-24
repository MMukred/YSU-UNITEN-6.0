"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";

import { supabase } from "@/lib/supabase/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const resetPasswordSchema = z
    .object({
        password: z
            .string()
            .min(
                8,
                "Password must be at least 8 characters"
            ),

        confirmPassword:
            z.string(),
    })
    .refine(
        (data) =>
            data.password ===
            data.confirmPassword,
        {
            path: [
                "confirmPassword",
            ],
            message:
                "Passwords do not match",
        }
    );

type ResetPasswordFormValues =
    z.infer<
        typeof resetPasswordSchema
    >;

export default function ResetPasswordPage() {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordFormValues>(
        {
            resolver:
                zodResolver(
                    resetPasswordSchema as any
                ),
        }
    );

    async function onSubmit(
        data: ResetPasswordFormValues
    ) {
        try {
            setLoading(true);

            const { error } =
                await supabase.auth.updateUser(
                    {
                        password:
                        data.password,
                    }
                );

            if (error) {
                toast.error(
                    error.message
                );
                return;
            }

            toast.success(
                "Password updated successfully"
            );

            router.push(
                "/login"
            );
        } catch {
            toast.error(
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center px-4 py-10">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>
                        Reset Password
                    </CardTitle>

                    <CardDescription>
                        Enter your new password.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form
                        onSubmit={handleSubmit(
                            onSubmit
                        )}
                        className="space-y-5"
                    >
                        <div className="space-y-2">
                            <Label htmlFor="password">
                                New Password
                            </Label>

                            <Input
                                id="password"
                                type="password"
                                {...register(
                                    "password"
                                )}
                            />

                            {errors.password && (
                                <p className="text-sm text-destructive">
                                    {
                                        errors
                                            .password
                                            .message
                                    }
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">
                                Confirm Password
                            </Label>

                            <Input
                                id="confirmPassword"
                                type="password"
                                {...register(
                                    "confirmPassword"
                                )}
                            />

                            {errors.confirmPassword && (
                                <p className="text-sm text-destructive">
                                    {
                                        errors
                                            .confirmPassword
                                            .message
                                    }
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={
                                loading
                            }
                        >
                            {loading
                                ? "Updating..."
                                : "Update Password"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}