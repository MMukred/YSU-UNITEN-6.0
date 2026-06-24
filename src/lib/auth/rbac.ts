export function hasRole(
    roles: string[],
    role: string
) {
    return roles.includes(role);
}

export function hasPermission(
    permissions: string[],
    permission: string
) {
    return permissions.includes(
        permission
    );
}

export function isAdmin(
    roles: string[]
) {
    return (
        roles.includes(
            "super_admin"
        ) ||
        roles.includes("admin")
    );
}

export function isSuperAdmin(
    roles: string[]
) {
    return roles.includes(
        "super_admin"
    );
}

export function isCommittee(
    roles: string[]
) {
    return roles.includes(
        "committee_member"
    );
}