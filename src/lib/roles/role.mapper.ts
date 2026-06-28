import type {
    Role,
    RoleName,
    UserRole,
} from "./models";

/**
 * Database representation of a role.
 *
 * This mirrors the persistence schema and should never
 * be exposed outside the persistence layer.
 *
 * Replace this interface with generated Supabase Row
 * types when database types are introduced.
 */
export interface DatabaseRole {
    id: string;

    name: RoleName;

    description: string | null;
}

/**
 * Database representation of a user-role assignment.
 *
 * This mirrors the join between profiles and roles.
 */
export interface DatabaseUserRole {
    profile_id: string;

    role: DatabaseRole;
}

/**
 * Maps a persistence role into the application's
 * role domain model.
 */
export function toRole(
    row: DatabaseRole
): Role {
    return {
        id: row.id,

        name: row.name,

        description:
        row.description,
    };
}

/**
 * Maps a persistence role assignment into the
 * application's domain model.
 */
export function toUserRole(
    row: DatabaseUserRole
): UserRole {
    return {
        profileId:
        row.profile_id,

        role:
            toRole(
                row.role
            ),
    };
}