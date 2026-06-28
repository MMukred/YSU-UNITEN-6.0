"use client";

import { useState } from "react";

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

const forgotPasswordSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please enter a valid email address"),
});

type ForgotPasswordFormValues =
    z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
    const [loading, setLoading] =
        useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(
            forgotPasswordSchema
        ),
    });

    async function onSubmit(
        data: ForgotPasswordFormValues
    ) {
        if (loading) return;

        try {
            setLoading(true);

            const redirectTo =
                `${process.env.NEXT_PUBLIC_SITE_URL}/reset-password`;

            const { error } =
                await supabase.auth.resetPasswordForEmail(
                    data.email,
                    {
                        redirectTo,
                    }
                );

            if (error) {
                console.error(
                    "Password reset error:",
                    error
                );

                toast.error(
                    "Unable to send the password reset email. Please try again."
                );

                return;
            }

            toast.success(
                "If an account exists for this email address, we've sent a password reset link."
            );
        } catch (error) {
            console.error(error);

            toast.error(
                "Something went wrong. Please try again."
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
                        Forgot Password
                    </CardTitle>

                    <CardDescription>
                        Enter your email address and we'll send you instructions to reset your password.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form
                        onSubmit={handleSubmit(
                            onSubmit
                        )}
                        className="space-y-5"
                        noValidate
                    >
                        <div className="space-y-2">
                            <Label htmlFor="email">
                                Email
                            </Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                disabled={loading}
                                aria-invalid={
                                    !!errors.email
                                }
                                aria-describedby={
                                    errors.email
                                        ? "email-error"
                                        : undefined
                                }
                                {...register(
                                    "email"
                                )}
                            />

                            {errors.email && (
                                <p
                                    id="email-error"
                                    className="text-sm text-destructive"
                                >
                                    {
                                        errors
                                            .email
                                            .message
                                    }
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading
                                ? "Sending..."
                                : "Send Reset Link"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}