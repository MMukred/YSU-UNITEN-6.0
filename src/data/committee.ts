import type {
    CommitteeMember,
    CommitteeRole,
    CommitteeTerm,
} from "@/types/committee";

export const committeeTerms: CommitteeTerm[] = [
    {
        id: "2026",
        name: "اللجنة الإدارية 2026",
        year: 2026,
        startDate: "2026-01-01",
        endDate: "2026-12-31",
        isActive: true,
    },
];

export const committeeRoles: CommitteeRole[] = [
    {
        id: "president",
        title: "رئيس الاتحاد",
        sortOrder: 1,
    },
    {
        id: "vice-president",
        title: "نائب الرئيس",
        sortOrder: 2,
    },
    {
        id: "secretary",
        title: "الأمين العام",
        sortOrder: 3,
    },
    {
        id: "treasurer",
        title: "أمين الصندوق",
        sortOrder: 4,
    },
];

export const committeeMembers: CommitteeMember[] = [];