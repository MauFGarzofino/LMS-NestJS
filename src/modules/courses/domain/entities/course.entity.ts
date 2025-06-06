import { Unit } from './unit.entity';

export class Course {
	id: string;
	programId: string; // Referencia al programa (carrera o posgrado)
	teacherId?: string; // Referencia al docente asignado
	enrollmentCodeId: string; // Código único para inscripción
	units?: Unit[];

	name: string;
	description?: string;
	image?: string;
	isActive?: boolean;
	teacherName?: string; // se rellena cuando se asigne a un docente
	enrollmentCode?: string; // Código de inscripción, opcional para uso interno

	academicLevel: number; // número de semestre, año o módulo
	academicPeriod: string; // Período académico, opcional

	createdAt: Date;
	updatedAt: Date;

	constructor(partial: Partial<Course>) {
		this.id = partial.id ?? '';
		this.name = partial.name ?? '';
		this.description = partial.description ?? '';
		this.image = partial.image ?? '';
		this.isActive = partial.isActive ?? true;
		this.enrollmentCodeId = partial.enrollmentCodeId ?? '';
		this.programId = partial.programId ?? '';
		this.teacherId = partial.teacherId;
		this.teacherName = partial.teacherName;
		this.units = partial.units ?? [];
		this.academicLevel = partial.academicLevel ?? 1;
		this.academicPeriod = partial.academicLevel ? partial.academicPeriod ?? '' : '2025-I';
		this.createdAt = partial.createdAt ?? new Date();
		this.updatedAt = partial.updatedAt ?? new Date();
	}
}
