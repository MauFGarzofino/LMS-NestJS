export class Topic {
    id: string;
    name: string;
    unitId: string;
    order: number;
    requirements: string[];
    completionType: "automatic" | "quiz" | "download";
    createdAt: Date;
    updatedAt: Date;
}