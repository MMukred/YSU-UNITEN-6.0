export type Profile = {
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

export type Role = {
    id: string;
    name: string;
};

export type Permission = {
    id: string;
    key: string;
    category: string;
};