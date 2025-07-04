import { Faculty } from "./faculty.entity";
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export const FACULTY_REPOSITORY = 'IFacultyRepository';

export interface IFacultyRepository {
    findAll(pagination: { page: number; limit: number }): Promise<PaginationResult<Faculty>>;
    findById(id: string): Promise<Faculty>;
    findByShortName(shortName: string): Promise<Faculty>;
    create(faculty: Faculty): Promise<Faculty>;
    update(shortName: string, changes: Partial<Faculty>): Promise<Faculty>;
    softDelete(shortName: string): Promise<Faculty>;
    existsByShortName(shortName: string): Promise<boolean>;
}

