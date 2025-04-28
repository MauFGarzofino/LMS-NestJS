export class LiteCourseInfo {
    id: string;
    name: string;
    description?: string;
    image?: string;
    teacherName: string;

    constructor(partial: Partial<LiteCourseInfo>) {
        Object.assign(this, partial);
    }
}