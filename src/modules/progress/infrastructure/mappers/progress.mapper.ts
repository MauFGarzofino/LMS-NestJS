import { Progress } from '../../domain/entities/progress.entity';
import { UnitProgress } from '../../domain/entities/unit-progress.entity';
import { TopicProgress } from '../../domain/entities/topic-progress.entity';
import { ProgressDocument } from '../schemas/progress.schema';

export function mapToDomainProgress(doc: ProgressDocument): Progress {
	return new Progress({
		_id: doc._id?.toString?.() ?? '',
		userId: doc.userId,
		courseId: doc.courseId,
		programId: doc.programId,
		enrollmentDate: doc.enrollmentDate,
		overallProgress: doc.overallProgress,
		state: doc.state ?? 'En progreso',
		units: Array.isArray(doc.units)
			? doc.units.map(
					(unit) =>
						new UnitProgress({
							unitId: unit.unitId,
							completed: unit.completed,
							topics: Array.isArray(unit.topics)
								? unit.topics.map(
										(topic) =>
											new TopicProgress({
												topicId: topic.topicId,
												completed: topic.completed,
												score: topic.score,
												completedAt: topic.completedAt,
											}),
									)
								: [],
						}),
				)
			: [],
	});
}
