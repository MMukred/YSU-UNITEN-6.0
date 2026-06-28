"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import { authService } from "@/lib/auth/auth-service";

import { logger } from "@/lib/logger";

import type {
    AppSession,
    AppUser,
} from "@/lib/auth/models";

import type {
    Profile,
} from "@/lib/profile/models";

import type {
    Role,
} from "@/lib/roles/models";

import type {
    Permission,
} from "@/lib/permissions/models";

/**
 * Authentication lifecycle.
 */
export type AuthStatus =
    | "loading"
    | "authenticated"
    | "unauthenticated";

/**
 * Internal immutable authentication state.
 *
 * This state is owned exclusively by the provider.
 * Consumers receive a flattened API through AuthContext.
 */
interface AuthState {
    status: AuthStatus;

    session: AppSession | null;

    user: AppUser | null;

    profile: Profile | null;

    roles: Role[];

    permissions: Permission[];
}

export interface AuthContextValue {
    session: AppSession | null;

    user: AppUser | null;

    profile: Profile | null;

    roles: Role[];

    permissions: Permission[];

    authenticated: boolean;

    loading: boolean;

    refreshProfile(): Promise<void>;

    refreshAuthorization(): Promise<void>;

    signOut(): Promise<void>;
}

const initialState: AuthState = {
    status: "loading",

    session: null,

    user: null,

    profile: null,

    roles: [],

    permissions: [],
};

const AuthContext =
    createContext<AuthContextValue | null>(
        null
    );

interface Props {
    children: ReactNode;
}

export function AuthProvider({
                                 children,
                             }: Props) {
    const [state, setState] =
        useState<AuthState>(
            initialState
        );

    /**
     * Clears all authentication and authorization state.
     */
    const clearAuthState =
        useCallback(() => {
            setState({
                status:
                    "unauthenticated",

                session:
                    null,

                user: null,

                profile:
                    null,

                roles: [],

                permissions: [],
            });
        }, []);

    /**
     * Applies an authenticated state.
     *
     * Authorization data is intentionally passed in so
     * the provider performs only a single state update.
     *
     * Once AuthorizationService is introduced, this
     * function will remain unchanged.
     */
    const applyAuthenticatedState =
        useCallback(
            (
                session: AppSession,
                user: AppUser,
                authorization: {
                    profile: Profile | null;
                    roles: Role[];
                    permissions: Permission[];
                }
            ) => {
                setState({
                    status:
                        "authenticated",

                    session,

                    user,

                    profile:
                    authorization.profile,

                    roles:
                    authorization.roles,

                    permissions:
                    authorization.permissions,
                });
            },
            []
        );
    /**
     * Loads the current authorization information.
     *
     * TODO:
     * Replace the implementation with:
     *
     * authorizationService.getAuthorization(userId)
     *
     * once the authorization layer is introduced.
     */
    const loadAuthorization =
        useCallback(
            async (
                userId: string
            ): Promise<{
                profile: Profile | null;
                roles: Role[];
                permissions: Permission[];
            }> => {
                const profileResult =
                    await profileService.getProfile(
                        userId
                    );

                const rolesResult =
                    await roleService.getUserRoles(
                        userId
                    );

                const roles =
                    rolesResult.success
                        ? rolesResult.data.map(
                            (
                                item
                            ) =>
                                item.role
                        )
                        : [];

                /**
                 * Temporary implementation.
                 *
                 * Permissions will be loaded through
                 * AuthorizationService in a future
                 * infrastructure refactor.
                 */
                const permissions: Permission[] =
                    [];

                return {
                    profile:
                        profileResult.success
                            ? profileResult.data
                            : null,

                    roles,

                    permissions,
                };
            },
            []
        );

    /**
     * Synchronizes the authenticated user.
     *
     * This is the single place responsible for
     * constructing authenticated state.
     */
    const synchronize =
        useCallback(
            async (
                session: AppSession
            ) => {
                const userResult =
                    await authService.getCurrentUser();

                if (
                    !userResult.success ||
                    !userResult.data
                ) {
                    clearAuthState();
                    return;
                }

                const user =
                    userResult.data;

                const authorization =
                    await loadAuthorization(
                        user.id
                    );

                applyAuthenticatedState(
                    session,
                    user,
                    authorization
                );
            },
            [
                clearAuthState,
                loadAuthorization,
                applyAuthenticatedState,
            ]
        );

    /**
     * Refreshes the current profile.
     */
    const refreshProfile =
        useCallback(
            async () => {
                if (
                    !state.user
                ) {
                    return;
                }

                const result =
                    await profileService.getProfile(
                        state.user.id
                    );

                if (
                    !result.success
                ) {
                    return;
                }

                setState(
                    (
                        previous
                    ) => ({
                        ...previous,

                        profile:
                        result.data,
                    })
                );
            },
            [state.user]
        );

    /**
     * Refreshes authorization data.
     */
    const refreshAuthorization =
        useCallback(
            async () => {
                if (
                    !state.user
                ) {
                    return;
                }

                const authorization =
                    await loadAuthorization(
                        state.user.id
                    );

                setState(
                    (
                        previous
                    ) => ({
                        ...previous,

                        profile:
                        authorization.profile,

                        roles:
                        authorization.roles,

                        permissions:
                        authorization.permissions,
                    })
                );
            },
            [
                state.user,
                loadAuthorization,
            ]
        );

    /**
     * Signs the current user out.
     */
    const signOut =
        useCallback(
            async () => {
                const result =
                    await authService.signOut();

                if (
                    !result.success
                ) {
                    logger.error(
                        "Failed to sign out.",
                        {
                            operation:
                                "signOut",
                            error:
                            result.error,
                        }
                    );

                    return;
                }

                clearAuthState();
            },
            [
                clearAuthState,
            ]
        );
    useEffect(() => {
        let cancelled = false;

        async function initialize() {
            try {
                const sessionResult =
                    await authService.getSession();

                if (cancelled) {
                    return;
                }

                if (
                    !sessionResult.success ||
                    !sessionResult.data
                ) {
                    clearAuthState();
                    return;
                }

                await synchronize(
                    sessionResult.data
                );
            } catch (error) {
                logger.error(
                    "Failed to initialize authentication.",
                    {
                        operation:
                            "initialize",
                        error,
                    }
                );

                if (!cancelled) {
                    clearAuthState();
                }
            }
        }

        initialize();

        const {
            data: { subscription },
        } =
            authService.onAuthStateChange(
                async (
                    _event,
                    session
                ) => {
                    if (cancelled) {
                        return;
                    }

                    try {
                        if (!session) {
                            clearAuthState();
                            return;
                        }

                        await synchronize(
                            session
                        );
                    } catch (error) {
                        logger.error(
                            "Failed to synchronize authentication state.",
                            {
                                operation:
                                    "onAuthStateChange",
                                error,
                            }
                        );

                        if (!cancelled) {
                            clearAuthState();
                        }
                    }
                }
            );

        return () => {
            cancelled = true;
            subscription.unsubscribe();
        };
    }, [
        clearAuthState,
        synchronize,
    ]);

    const value =
        useMemo<AuthContextValue>(
            () => ({
                session:
                state.session,

                user:
                state.user,

                profile:
                state.profile,

                roles:
                state.roles,

                permissions:
                state.permissions,

                authenticated:
                    state.status ===
                    "authenticated",

                loading:
                    state.status ===
                    "loading",

                refreshProfile,

                refreshAuthorization,

                signOut,
            }),
            [
                state,
                refreshProfile,
                refreshAuthorization,
                signOut,
            ]
        );

    return (
        <AuthContext.Provider
            value={value}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const context =
        useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider."
        );
    }

    return context;
}