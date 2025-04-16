import { UnitProgress } from '../../domain/entities/unit-progress.entity';

export function mapToDomainUnitProgress(doc: any): UnitProgress {
	return new UnitProgress({
		unitId: doc.unitId,
		completed: doc.completed,
		topics: doc.topics,
	});
}
