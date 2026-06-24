export interface BaseEntity {
    id: string;
    createdAt: string;
    updatedAt: string;
}

export type Status =
    | "active"
    | "inactive"
    | "pending"
    | "approved"
    | "rejected";

export interface SelectOption {
    label: string;
    value: string;
}