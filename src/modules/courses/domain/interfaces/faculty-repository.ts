import { Faculty } from "../entities/faculty.entity";
import { Major } from "../entities/major.entity";

export const FACULTIES_REPOSITORY = "FacultiesRepository";

export interface FacultyRepository {
    findAll(page: number, limit: number, isSimple: boolean): Promise<Faculty[]>;
    findOne(id: string): Promise<Faculty>;
    createFaculty(faculty: Partial<Faculty>): Promise<Faculty>;
    updateFaculty(id: string, faculty: Partial<Faculty>): Promise<Faculty>;
    deleteFaculty(id: string): Promise<Faculty>;

    // ✅ Métodos para manejar `majors` dentro de `faculty`
    createMajor(facultyId: string, major: Partial<Major>): Promise<Faculty>;
    updateMajor(facultyId: string, majorId: string, major: Partial<Major>): Promise<Faculty>;
    deleteMajor(facultyId: string, majorId: string): Promise<Faculty>;
}