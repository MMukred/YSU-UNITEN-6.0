import { supabase } from "@/lib/supabase/client";

import { logger } from "@/lib/logger";

import {
    ok,
    fail,
    type Result,
} from "@/lib/result";

import type {
    Profile,
    ProfileUpdateRequest,
    ProfileUpdateResult,
} from "./models";

import {
    ProfileErrorCode,
    mapProfileError,
} from "./profile-errors";

import {
    toProfile,
    toDatabaseProfileUpdate,
    type DatabaseProfile,
} from "./profile-mapper";

/**
 * Handles all profile persistence operations.
 *
 * This service is the single entry point for interacting
 * with the application's profile domain.
 *
 * Consumers must never query the profiles table directly.
 */
class ProfileService {
    /**
     * Retrieves a profile by user ID.
     */
    async getProfile(
        userId: string
    ): Promise<
        Result<
            Profile | null,
            ProfileErrorCode
        >
    > {
        const {
            data,
            error,
        } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", userId)
            .maybeSingle();

        if (error) {
            logger.error(
                "Failed to load profile.",
                {
                    operation:
                        "getProfile",
                    userId,
                    error,
                }
            );

            return fail(
                mapProfileError(error)
            );
        }

        if (!data) {
            return ok(null);
        }

        return ok(
            toProfile(
                data as DatabaseProfile
            )
        );
    }

    /**
     * Updates an existing profile.
     */
    async updateProfile(
        userId: string,
        request: ProfileUpdateRequest
    ): Promise<
        Result<
            ProfileUpdateResult,
            ProfileErrorCode
        >
    > {
        const {
            data,
            error,
        } = await supabase
            .from("profiles")
            .update(
                toDatabaseProfileUpdate(
                    request
                )
            )
            .eq("id", userId)
            .select()
            .single();

        if (error) {
            logger.error(
                "Failed to update profile.",
                {
                    operation:
                        "updateProfile",
                    userId,
                    error,
                }
            );

            return fail(
                mapProfileError(error)
            );
        }

        return ok({
            profile:
                toProfile(
                    data as DatabaseProfile
                ),
        });
    }
}

/**
 * Singleton profile service.
 */
export const profileService =
    new ProfileService();