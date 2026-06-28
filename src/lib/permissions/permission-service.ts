import { supabase } from "@/lib/supabase/client";

import { logger } from "@/lib/logger";

import {
    fail,
    ok,
    type Result,
} from "@/lib/result";

import type {
    Permission,
    RolePermission,
} from "./models";

import {
    PermissionErrorCode,
    mapPermissionError,
} from "./permission-errors";

import {
    toPermission,
    toRolePermission,
    type DatabasePermission,
    type DatabaseRolePermission,
} from "./permission.mapper";

/**
 * Handles all permission persistence operations.
 *
 * This service is the single entry point for interacting
 * with the application's permission domain.
 *
 * Consumers must never query permission tables directly.
 */
class PermissionService {
    /**
     * Retrieves every application permission.
     */
    async getPermissions(): Promise<
        Result<
            Permission[],
            PermissionErrorCode
        >
    > {
        const {
            data,
            error,
        } = await supabase
            .from("permissions")
            .select(`
                id,
                key,
                name,
                description
            `);

        if (error) {
            logger.error(
                "Failed to load permissions.",
                {
                    operation:
                        "getPermissions",
                    error,
                }
            );

            return fail(
                mapPermissionError(error)
            );
        }

        const permissions =
            (data ?? []).map(
                (row) =>
                    toPermission(
                        row as DatabasePermission
                    )
            );

        return ok(permissions);
    }

    /**
     * Retrieves a permission by identifier.
     */
    async getPermission(
        permissionId: string
    ): Promise<
        Result<
            Permission | null,
            PermissionErrorCode
        >
    > {
        const {
            data,
            error,
        } = await supabase
            .from("permissions")
            .select(`
                id,
                key,
                name,
                description
            `)
            .eq(
                "id",
                permissionId
            )
            .maybeSingle();

        if (error) {
            logger.error(
                "Failed to load permission.",
                {
                    operation:
                        "getPermission",
                    permissionId,
                    error,
                }
            );

            return fail(
                mapPermissionError(error)
            );
        }

        if (!data) {
            return ok(null);
        }

        return ok(
            toPermission(
                data as DatabasePermission
            )
        );
    }

    /**
     * Retrieves every permission assigned to a role.
     */
    async getRolePermissions(
        roleId: string
    ): Promise<
        Result<
            RolePermission[],
            PermissionErrorCode
        >
    > {
        const {
            data,
            error,
        } = await supabase
            .from("role_permissions")
            .select(`
                role_id,
                permission:permissions (
                    id,
                    key,
                    name,
                    description
                )
            `)
            .eq(
                "role_id",
                roleId
            );

        if (error) {
            logger.error(
                "Failed to load role permissions.",
                {
                    operation:
                        "getRolePermissions",
                    roleId,
                    error,
                }
            );

            return fail(
                mapPermissionError(error)
            );
        }

        const permissions =
            (data ?? []).map(
                (row) =>
                    toRolePermission(
                        row as DatabaseRolePermission
                    )
            );

        return ok(
            permissions
        );
    }
}

/**
 * Singleton permission service.
 */
export const permissionService =
    new PermissionService();