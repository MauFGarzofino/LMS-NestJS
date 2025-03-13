export class Major {
    id: string;
    name: string;
    facultyId: string;
    description: string;
    image?: string;
    courses: string[];
    isActive?: boolean;
    createdAt: Date;
    lastUpdated: Date;
}