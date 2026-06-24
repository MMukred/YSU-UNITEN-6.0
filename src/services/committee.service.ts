import type {
    CommitteeMember,
    CommitteeRole,
    CommitteeTerm,
} from "@/types/committee";

const committeeTerms: CommitteeTerm[] = [
    {
        id: "2026",
        name: "YSU Committee 2026",
        year: 2026,
        startDate: "2026-01-01",
        endDate: "2026-12-31",
        isActive: true,
    },
    {
        id: "2025",
        name: "YSU Committee 2025",
        year: 2025,
        startDate: "2025-01-01",
        endDate: "2025-12-31",
        isActive: false,
    },
];

const committeeRoles: CommitteeRole[] = [
    {
        id: "president",
        title: "President",
        sortOrder: 1,
    },
    {
        id: "vice-president",
        title: "Vice President",
        sortOrder: 2,
    },
    {
        id: "secretary",
        title: "Secretary",
        sortOrder: 3,
    },
    {
        id: "media-director",
        title: "Media Director",
        sortOrder: 4,
    },
];

const committeeMembers: CommitteeMember[] = [
    {
        id: "1",
        name: "محمد أحمد",
        roleId: "president",
        termId: "2026",
    },
    {
        id: "2",
        name: "أحمد علي",
        roleId: "vice-president",
        termId: "2026",
    },
    {
        id: "3",
        name: "عبدالله محمد",
        roleId: "secretary",
        termId: "2026",
    },
    {
        id: "4",
        name: "خالد حسن",
        roleId: "media-director",
        termId: "2026",
    },
];

export function getCommitteeTerms() {
    return committeeTerms;
}

export function getActiveCommitteeTerm() {
    return committeeTerms.find(
        (term) => term.isActive
    );
}

export function getCommitteeRoles() {
    return committeeRoles;
}

export function getCommitteeMembers() {
    return committeeMembers;
}

export function getCommitteeMembersByTerm(
    termId: string
) {
    return committeeMembers.filter(
        (member) => member.termId === termId
    );
}
