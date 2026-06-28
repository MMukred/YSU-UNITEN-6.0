/**
 * Valid application permission names.
 *
 * These represent the application's authorization domain
 * and are intentionally independent of the underlying
 * database schema.
 */
export type PermissionKey =
    | "dashboard.view"

    | "users.view"
    | "users.create"
    | "users.update"
    | "users.delete"

    | "roles.view"
    | "roles.manage"

    | "events.view"
    | "events.create"
    | "events.update"
    | "events.delete"

    | "announcements.view"
    | "announcements.create"
    | "announcements.update"
    | "announcements.delete"

    | "gallery.view"
    | "gallery.upload"
    | "gallery.update"
    | "gallery.delete"

    | "leaders.view"
    | "leaders.manage"

    | "settings.view"
    | "settings.update";

/**
 * Application permission domain model.
 */
export interface Permission {
    /**
     * Permission identifier.
     */
    id: string;

    /**
     * Unique permission key.
     */
    key: PermissionKey;

    /**
     * Human-readable permission name.
     */
    name: string;

    /**
     * Optional description.
     */
    description: string | null;
}

/**
 * Represents a permission assigned to a role.
 */
export interface RolePermission {
    /**
     * Role identifier.
     */
    roleId: string;

    /**
     * Assigned permission.
     */
    permission: Permission;
}