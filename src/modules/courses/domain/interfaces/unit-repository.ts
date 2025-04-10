import { Course } from "../entities/course.entity";
import { Unit } from "../entities/unit.entity";

export interface UnitRepositoryInterface {
	addUnit(courseId: string, unit: Unit): Promise<Course>;

	updateUnit(
		courseId: string,
		unitId: string,
		unit: Partial<Unit>,
	): Promise<Course>;

	removeUnit(courseId: string, unitId: string): Promise<Course>;
}
