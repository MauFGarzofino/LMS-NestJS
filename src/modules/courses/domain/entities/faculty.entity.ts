import { Major } from "./major.entity";

export class Faculty {
    id: string;
    name: string;
    description?: string;
    isActive?: boolean;
    majorIds?: string[];
    majors?: Major[];
    createdAt: Date;
    updatedAt: Date;
}