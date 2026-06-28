/**
 * Valid profile lifecycle states.
 *
 * These represent the application's profile domain and
 * are intentionally independent of the underlying
 * database representation.
 */
export type ProfileStatus =
    | "pending"
    | "active"
    | "inactive"
    | "suspended";

/**
 * Application profile domain model.
 *
 * This model represents the application's profile domain
 * and is intentionally independent of the underlying
 * database schema.
 */
export interface Profile {
    id: string;

    email: string;

    fullName: string | null;

    studentId: string | null;

    phone: string | null;

    nationality: string | null;

    program: string | null;

    faculty: string | null;

    academicYear: string | null;

    avatarUrl: string | null;

    bio: string | null;

    status: ProfileStatus;
}

/**
 * Editable profile fields.
 */
export interface ProfileUpdateRequest {
    fullName: string | null;

    phone: string | null;

    nationality: string | null;

    program: string | null;

    faculty: string | null;

    academicYear: string | null;

    avatarUrl: string | null;

    bio: string | null;
}

/**
 * Result returned after a successful profile update.
 */
export interface ProfileUpdateResult {
    profile: Profile;
}