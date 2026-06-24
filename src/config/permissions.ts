import { UserRole } from "@/types/roles";

export const roleHierarchy = {
    [UserRole.MEMBER]: 1,
    [UserRole.COMMITTEE_MEMBER]: 2,
    [UserRole.EDITOR]: 3,
    [UserRole.ADMIN]: 4,
    [UserRole.SUPER_ADMIN]: 5,
};

export const permissions = {
    manageMembers: UserRole.ADMIN,
    manageEvents: UserRole.EDITOR,
    manageAnnouncements: UserRole.EDITOR,
    manageDocuments: UserRole.COMMITTEE_MEMBER,
    manageCommittee: UserRole.ADMIN,
    manageRoles: UserRole.SUPER_ADMIN,
    manageSettings: UserRole.SUPER_ADMIN,
} as const;