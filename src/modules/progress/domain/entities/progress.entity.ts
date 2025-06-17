import { UnitProgress } from './unit-progress.entity';

export class Progress {
	id: string;
	userId: string;
	courseId: string;
	courseSlug: string;
	programId: string;
	enrollmentDate: Date;
	overallProgress: number; // 0 - 100
	state: 'En progreso' | 'Finalizado';
	accessState: 'Activo' | 'Inactivo';
	units: UnitProgress[];

	constructor(partial: Partial<Progress>) {
		this.id = partial.id ?? '';
		this.userId = partial.userId ?? '';
		this.courseId = partial.courseId ?? '';
		this.courseSlug = partial.courseSlug ?? '';
		this.programId = partial.programId ?? '';
		this.enrollmentDate = partial.enrollmentDate ?? new Date();
		this.overallProgress = partial.overallProgress ?? 0;
		this.state = partial.state ?? 'En progreso';
		this.accessState = partial.accessState ?? 'Activo';
		this.units = (partial.units ?? []).map((u) => new UnitProgress(u));
	}
}
