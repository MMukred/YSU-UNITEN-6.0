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

const registerSchema = z
    .object({
        email: z
            .string()
            .email("Please enter a valid email address"),

        password: z
            .string()
            .min(
                8,
                "Password must be at least 8 characters"
            ),

        confirmPassword: z.string(),
    })
    .refine(
        (data) =>
            data.password ===
            data.confirmPassword,
        {
            message:
                "Passwords do not match",
            path: ["confirmPassword"],
        }
    );

type RegisterFormValues =
    z.infer<typeof registerSchema>;

export default function RegisterPage() {
    const router = useRouter();

    const [loading, setLoading] =
        useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema as any),
    });

    async function onSubmit(
        data: RegisterFormValues
    ) {
        try {
            setLoading(true);

            const { error } =
                await supabase.auth.signUp({
                    email: data.email,
                    password: data.password,
                    options: {
                        emailRedirectTo:
                            `${window.location.origin}/auth/verify-email`,
                    },
                });

            if (error) {
                toast.error(error.message);
                return;
            }

            toast.success(
                "Account created successfully"
            );

            router.push(
                "/verify-email"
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
                        Create Account
                    </CardTitle>

                    <CardDescription>
                        Join YSU UNITEN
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
                                {...register("email")}
                            />

                            {errors.email && (
                                <p className="text-sm text-destructive">
                                    {
                                        errors.email
                                            .message
                                    }
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">
                                Password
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
                                        errors.password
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
                            disabled={loading}
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create Account"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
}