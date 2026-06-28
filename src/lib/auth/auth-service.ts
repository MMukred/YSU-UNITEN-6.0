import type {
    Session,
    User,
} from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase/client";

import { env } from "@/lib/config/env";
import { logger } from "@/lib/logger";

import {
    AuthErrorCode,
    mapAuthError,
} from "@/lib/auth/auth-errors";

import {
    ok,
    fail,
    type Result,
} from "@/lib/result";

/**
 * Centralized authentication service.
 *
 * This is the only layer allowed to communicate
 * directly with Supabase Authentication.
 *
 * UI components must never import Supabase Auth.
 */
class AuthService {
    /**
     * Reserved for future authentication events.
     *
     * Example:
     * onAuthStateChange(...)
     */
    // onAuthStateChange() {}

    /**
     * Normalizes email addresses before sending
     * them to the authentication provider.
     */
    private normalizeEmail(
        email: string
    ): string {
        return email
            .trim()
            .toLowerCase();
    }

    /**
     * Signs a user into the application.
     */
    async signIn(
        email: string,
        password: string
    ): Promise<
        Result<
            Session,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.signInWithPassword(
                {
                    email:
                        this.normalizeEmail(
                            email
                        ),
                    password,
                }
            );

        if (response.error) {
            logger.error(
                "Authentication failed.",
                {
                    operation:
                        "signIn",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        const session =
            response.data.session;

        if (!session) {
            logger.error(
                "Authentication invariant violated.",
                {
                    operation:
                        "signIn",
                    reason:
                        "No session returned after successful authentication.",
                }
            );

            return fail(
                AuthErrorCode.UNKNOWN
            );
        }

        return ok(session);
    }

    /**
     * Registers a new user account.
     *
     * Note:
     * When email confirmation is enabled,
     * Supabase may legitimately return
     * a null user until verification
     * has completed.
     */
    async register(
        email: string,
        password: string
    ): Promise<
        Result<
            User | null,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.signUp(
                {
                    email:
                        this.normalizeEmail(
                            email
                        ),
                    password,
                }
            );

        if (response.error) {
            logger.error(
                "Registration failed.",
                {
                    operation:
                        "register",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        /**
         * Returning null is intentional.
         *
         * Supabase may not immediately
         * return a user object when email
         * confirmation is required.
         */
        return ok(
            response.data.user
        );
    }
    /**
     * Signs the current user out.
     */
    async signOut(): Promise<
        Result<
            void,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.signOut();

        if (response.error) {
            logger.error(
                "Sign out failed.",
                {
                    operation:
                        "signOut",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        return ok(
            undefined
        );
    }

    /**
     * Sends a password reset email.
     *
     * This method intentionally does not reveal
     * whether the email address exists.
     */
    async sendPasswordReset(
        email: string
    ): Promise<
        Result<
            void,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.resetPasswordForEmail(
                this.normalizeEmail(
                    email
                ),
                {
                    redirectTo:
                        `${env.app.siteUrl}/reset-password`,
                }
            );

        if (response.error) {
            logger.error(
                "Password reset request failed.",
                {
                    operation:
                        "sendPasswordReset",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        return ok(
            undefined
        );
    }

    /**
     * Updates the authenticated user's password.
     */
    async updatePassword(
        password: string
    ): Promise<
        Result<
            User,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.updateUser(
                {
                    password,
                }
            );

        if (response.error) {
            logger.error(
                "Password update failed.",
                {
                    operation:
                        "updatePassword",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        const user =
            response.data.user;

        if (!user) {
            logger.error(
                "Authentication invariant violated.",
                {
                    operation:
                        "updatePassword",
                    reason:
                        "No user returned after successful password update.",
                }
            );

            return fail(
                AuthErrorCode.UNKNOWN
            );
        }

        return ok(user);
    }
    /**
     * Refreshes the current authentication session.
     */
    async refreshSession(): Promise<
        Result<
            Session,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.refreshSession();

        if (response.error) {
            logger.error(
                "Session refresh failed.",
                {
                    operation:
                        "refreshSession",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        const session =
            response.data.session;

        if (!session) {
            logger.error(
                "Authentication invariant violated.",
                {
                    operation:
                        "refreshSession",
                    reason:
                        "No session returned after refresh.",
                }
            );

            return fail(
                AuthErrorCode.UNKNOWN
            );
        }

        return ok(session);
    }

    /**
     * Returns the current authenticated session.
     *
     * A missing session is considered a valid application
     * state and does not represent an authentication error.
     */
    async getSession(): Promise<
        Result<
            Session | null,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.getSession();

        if (response.error) {
            logger.error(
                "Failed to retrieve session.",
                {
                    operation:
                        "getSession",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        return ok(
            response.data.session
        );
    }

    /**
     * Returns the currently authenticated user.
     *
     * A null user simply means no user is currently signed in.
     */
    async getCurrentUser(): Promise<
        Result<
            User | null,
            AuthErrorCode
        >
    > {
        const response =
            await supabase.auth.getUser();

        if (response.error) {
            logger.error(
                "Failed to retrieve current user.",
                {
                    operation:
                        "getCurrentUser",
                    error:
                    response.error,
                }
            );

            return fail(
                mapAuthError(
                    response.error
                ).code
            );
        }

        return ok(
            response.data.user
        );
    }
}

export const authService =
    new AuthService();