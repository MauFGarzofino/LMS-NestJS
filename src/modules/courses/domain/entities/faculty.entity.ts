import { Major } from "./major.entity";

export class Faculty {
    id: string;
    name: string;
    description?: string;
    isActive?: boolean;
    majors?: Major[];
    createdAt: Date;
    updatedAt: Date;
}