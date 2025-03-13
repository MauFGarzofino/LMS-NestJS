import { Faculty } from "../entities/faculty.entity";

export const FACULTIES_REPOSITORY = "FacultiesRepository";

export interface FacultyRepository {
    findAll(page: number, limit: number): Promise<Faculty[]>;
    findOne(id: string): Promise<Faculty>;
    createFaculty(faculty: Partial<Faculty>): Promise<Faculty>;
    updateFaculty(id: string, faculty: Partial<Faculty>): Promise<Faculty>;
    deleteFaculty(id: string): Promise<Faculty>;
}