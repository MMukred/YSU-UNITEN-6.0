import type {
    Profile,
    ProfileUpdateRequest,
} from "./models";

/**
 * Database representation of a profile row.
 *
 * This mirrors the persistence schema and should never
 * be exposed outside the persistence layer.
 *
 * Once generated Supabase database types are introduced,
 * this interface should be replaced with the generated
 * Row type.
 */
export interface DatabaseProfile {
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

    status:
        | "pending"
        | "active"
        | "inactive"
        | "suspended";
}

/**
 * Maps a persistence model into the application's
 * profile domain model.
 */
export function toProfile(
    row: DatabaseProfile
): Profile {
    return {
        id: row.id,

        email: row.email,

        fullName: row.full_name,

        studentId:
        row.student_id,

        phone: row.phone,

        nationality:
        row.nationality,

        program: row.program,

        faculty: row.faculty,

        academicYear:
        row.academic_year,

        avatarUrl:
        row.avatar_url,

        bio: row.bio,

        status: row.status,
    };
}

/**
 * Maps an application update request into the
 * persistence model.
 *
 * This isolates snake_case database naming from
 * the rest of the application.
 */
export function toDatabaseProfileUpdate(
    request: ProfileUpdateRequest
): Partial<DatabaseProfile> {
    return {
        full_name:
        request.fullName,

        phone:
        request.phone,

        nationality:
        request.nationality,

        program:
        request.program,

        faculty:
        request.faculty,

        academic_year:
        request.academicYear,

        avatar_url:
        request.avatarUrl,

        bio:
        request.bio,
    };
}