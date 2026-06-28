import type {
    Permission,
    PermissionKey,
    RolePermission,
} from "./models";

/**
 * Database representation of a permission.
 *
 * This mirrors the persistence schema and should never
 * be exposed outside the persistence layer.
 *
 * Replace this interface with generated Supabase Row
 * types when database types are introduced.
 */
export interface DatabasePermission {
    id: string;

    key: PermissionKey;

    name: string;

    description: string | null;
}

/**
 * Database representation of a role-permission assignment.
 *
 * This mirrors the join between roles and permissions.
 */
export interface DatabaseRolePermission {
    role_id: string;

    permission: DatabasePermission;
}

/**
 * Maps a persistence permission into the application's
 * permission domain model.
 */
export function toPermission(
    row: DatabasePermission
): Permission {
    return {
        id: row.id,

        key: row.key,

        name: row.name,

        description: row.description,
    };
}

/**
 * Maps a persistence role-permission assignment into
 * the application's domain model.
 */
export function toRolePermission(
    row: DatabaseRolePermission
): RolePermission {
    return {
        roleId: row.role_id,

        permission: toPermission(
            row.permission
        ),
    };
}