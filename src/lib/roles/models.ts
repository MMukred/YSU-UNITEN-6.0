/**
 * Valid application role names.
 *
 * These represent the application's authorization domain
 * and are intentionally independent of the underlying
 * database schema.
 */
export type RoleName =
    | "super_admin"
    | "admin"
    | "committee_member"
    | "member";

/**
 * Application role domain model.
 */
export interface Role {
    /**
     * Application role identifier.
     */
    id: string;

    /**
     * Human-readable role name.
     */
    name: RoleName;

    /**
     * Optional description displayed to administrators.
     */
    description: string | null;
}

/**
 * Represents a role assignment for a user.
 */
export interface UserRole {
    /**
     * Profile identifier.
     */
    profileId: string;

    /**
     * Assigned role.
     */
    role: Role;
}