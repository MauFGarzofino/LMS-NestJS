import { TopicProgress } from './topic-progress.entity';

export class UnitProgress {
	unitId: string;
	completed: boolean; // Cambia a true cuando todos los tópicos de la unidad se completen (si no hay tópicos, se considera completada)
	topics: TopicProgress[]; 

	constructor(partial: Partial<UnitProgress>) {
		this.unitId = partial.unitId ?? '';
		this.completed = partial.completed ?? false;
		this.topics = (partial.topics ?? []).map((t) => new TopicProgress(t));
	}
}
