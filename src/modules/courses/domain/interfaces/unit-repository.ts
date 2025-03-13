import { Unit } from "../entities/unit.entity";

export const UNITS_REPOSITORY = "UnitsRepository";

export interface UnitRepository {
    findAllByCourse(courseId: string): Promise<Unit[]>;
    findOne(id: string): Promise<Unit>;
    createUnit(unit: Partial<Unit>): Promise<Unit>;
    updateUnit(id: string, unit: Partial<Unit>): Promise<Unit>;
    deleteUnit(id: string): Promise<Unit>;
}
