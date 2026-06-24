export interface CommitteeTerm {
    id: string;

    name: string;

    year: number;

    startDate: string;

    endDate: string;

    isActive: boolean;
}

export interface CommitteeRole {
    id: string;

    title: string;

    sortOrder: number;
}

export interface CommitteeMember {
    id: string;

    name: string;

    imageUrl?: string;

    bio?: string;

    roleId: string;

    termId: string;
}