import { Faculty } from "../entities/faculty.entity";
import { CreateMajorDto } from "../../presentation/dtos/major/CreateMajor.dto";
import { UpdateMajorDto } from "../../presentation/dtos/major/UpdateMajor.dto";
import { CreateFacultyDto } from "../../presentation/dtos/faculty/CreateFaculty.dto";
import { UpdateFacultyDto } from "../../presentation/dtos/faculty/UpdateFaculty.dto";

export const FACULTIES_REPOSITORY = "FacultiesRepository";

export interface FacultyRepository {
    findAll(page: number, limit: number): Promise<Faculty[]>;
    findOne(id: string): Promise<Faculty>;
    createFaculty(faculty: CreateFacultyDto): Promise<Faculty>;
    updateFaculty(id: string, faculty: UpdateFacultyDto): Promise<Faculty>;
    deleteFaculty(id: string): Promise<Faculty>;

    // ✅ Métodos para manejar `majors` dentro de `faculty`
    createMajor(facultyId: string, major: CreateMajorDto): Promise<Faculty>;
    updateMajor(facultyId: string, majorId: string, major: UpdateMajorDto): Promise<Faculty>;
    deleteMajor(facultyId: string, majorId: string): Promise<Faculty>;
}