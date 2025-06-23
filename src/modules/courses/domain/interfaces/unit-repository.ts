import { Unit } from '../entities/unit.entity';

export interface UnitRepositoryInterface {
	addUnit(courseId: string, unit: Partial<Unit>): Promise<Unit>;

	updateUnit(courseId: string, unitId: string, partial: Partial<Unit>): Promise<Unit>;

	removeUnit(courseId: string, unitId: string): Promise<void>;

	getUnits(courseId: string): Promise<Unit[]>;
}
