import { Major } from "../entities/major.entity";

export const MAJORS_REPOSITORY = "MajorsRepository";

export interface MajorRepository {
    findAll(): Promise<Major[]>;
    findOne(id: string): Promise<Major>;
    createMajor(major: Partial<Major>): Promise<Major>;
    updateMajor(id: string, major: Partial<Major>): Promise<Major>;
    deleteMajor(id: string): Promise<Major>;
}
