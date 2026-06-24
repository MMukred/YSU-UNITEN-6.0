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
        .email(
            "Please enter a valid email address"
        ),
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
            forgotPasswordSchema as any
        ),
    });

    async function onSubmit(
        data: ForgotPasswordFormValues
    ) {
        try {
            setLoading(true);

            const { error } =
                await supabase.auth.resetPasswordForEmail(
                    data.email,
                    {
                        redirectTo:
                            `${window.location.origin}/reset-password`,
                    }
                );

            if (error) {
                toast.error(
                    error.message
                );
                return;
            }

            toast.success(
                "Password reset email sent"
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
                        Forgot Password
                    </CardTitle>

                    <CardDescription>
                        Enter your email and we
                        will send you a password
                        reset link.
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
                            <Label htmlFor="email">
                                Email
                            </Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                {...register(
                                    "email"
                                )}
                            />

                            {errors.email && (
                                <p className="text-sm text-destructive">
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
                            disabled={
                                loading
                            }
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