"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import type { User } from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase/client";

type Profile = {
    id: string;
    email: string;
    full_name: string | null;
    student_id: string | null;
    phone: string | null;
    nationality: string | null;
    program: string | null;
    faculty: string | null;
    academic_year: string | null;
    avatar_url: string | null;
    bio: string | null;
    status: string;
};

type AuthContextType = {
    user: User | null;
    profile: Profile | null;

    roles: string[];
    permissions: string[];

    isAdmin: boolean;
    isCommittee: boolean;
    isSuperAdmin: boolean;

    loading: boolean;

    refreshProfile: () => Promise<void>;
};

const AuthContext =
    createContext<AuthContextType>({
        user: null,
        profile: null,

        roles: [],
        permissions: [],

        isAdmin: false,
        isCommittee: false,
        isSuperAdmin: false,

        loading: true,

        refreshProfile:
            async () => {},
    });

export function AuthProvider({
                                 children,
                             }: {
    children: React.ReactNode;
}) {
    const [user, setUser] =
        useState<User | null>(null);

    const [profile, setProfile] =
        useState<Profile | null>(null);

    const [roles, setRoles] =
        useState<string[]>([]);

    const [
        permissions,
        setPermissions,
    ] = useState<string[]>([]);

    const [loading, setLoading] =
        useState(true);

    async function loadProfile(
        userId: string
    ) {
        const {
            data,
            error,
        } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .single();

        if (error) {
            setProfile(null);
            return;
        }

        setProfile(
            data as Profile
        );
    }

    async function loadRoles(
        userId: string
    ) {
        const {
            data,
        } = await supabase
            .from("member_roles")
            .select(`
                role:roles (
                    name
                )
            `)
            .eq(
                "profile_id",
                userId
            );

        const roleNames =
            data
                ?.map(
                    (item: any) =>
                        item.role?.name
                )
                .filter(Boolean) ?? [];

        setRoles(roleNames);
    }

    async function loadPermissions(
        userId: string
    ) {
        const {
            data: memberRoles,
        } = await supabase
            .from("member_roles")
            .select("role_id")
            .eq(
                "profile_id",
                userId
            );

        if (
            !memberRoles ||
            memberRoles.length === 0
        ) {
            setPermissions([]);
            return;
        }

        const roleIds =
            memberRoles.map(
                (r) => r.role_id
            );

        const {
            data: rolePermissions,
        } = await supabase
            .from("role_permissions")
            .select(
                "permission_id"
            )
            .in(
                "role_id",
                roleIds
            );

        if (
            !rolePermissions ||
            rolePermissions.length === 0
        ) {
            setPermissions([]);
            return;
        }

        const permissionIds =
            rolePermissions.map(
                (p) =>
                    p.permission_id
            );

        const {
            data: permissionRows,
        } = await supabase
            .from("permissions")
            .select("key")
            .in(
                "id",
                permissionIds
            );

        setPermissions(
            permissionRows?.map(
                (p) => p.key
            ) ?? []
        );
    }

    async function refreshProfile() {
        const {
            data: { user },
        } =
            await supabase.auth.getUser();

        if (!user) {
            return;
        }

        await Promise.all([
            loadProfile(user.id),
            loadRoles(user.id),
            loadPermissions(
                user.id
            ),
        ]);
    }

    useEffect(() => {
        async function initialize() {
            const {
                data: { user },
            } =
                await supabase.auth.getUser();

            setUser(user);

            if (user) {
                await Promise.all([
                    loadProfile(
                        user.id
                    ),
                    loadRoles(
                        user.id
                    ),
                    loadPermissions(
                        user.id
                    ),
                ]);
            }

            setLoading(false);
        }

        initialize();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            async (
                _event,
                session
            ) => {
                const currentUser =
                    session?.user ??
                    null;

                setUser(
                    currentUser
                );

                if (
                    currentUser
                ) {
                    await Promise.all([
                        loadProfile(
                            currentUser.id
                        ),
                        loadRoles(
                            currentUser.id
                        ),
                        loadPermissions(
                            currentUser.id
                        ),
                    ]);
                } else {
                    setProfile(
                        null
                    );
                    setRoles([]);
                    setPermissions(
                        []
                    );
                }
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const isSuperAdmin =
        roles.includes(
            "super_admin"
        );

    const isAdmin =
        isSuperAdmin ||
        roles.includes("admin");

    const isCommittee =
        roles.includes(
            "committee_member"
        );

    return (
        <AuthContext.Provider
            value={{
                user,
                profile,

                roles,
                permissions,

                isAdmin,
                isCommittee,
                isSuperAdmin,

                loading,

                refreshProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(
        AuthContext
    );
}