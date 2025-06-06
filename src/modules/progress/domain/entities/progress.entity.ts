import { UnitProgress } from './unit-progress.entity';

export class Progress {
	_id: string;
	userId: string;
	courseId: string;
	programId: string;
	enrollmentDate: Date;
	overallProgress: number; // 0 - 100
	state: 'En progreso' | 'Finalizado';
	units: UnitProgress[];

	constructor(partial: Partial<Progress>) {
		this._id = partial._id ?? '';
		this.userId = partial.userId ?? '';
		this.courseId = partial.courseId ?? '';
		this.programId = partial.programId ?? '';
		this.enrollmentDate = partial.enrollmentDate ?? new Date();
		this.overallProgress = partial.overallProgress ?? 0;
		this.state = partial.state ?? 'En progreso';
		this.units = (partial.units ?? []).map((u) => new UnitProgress(u));
	}
}
