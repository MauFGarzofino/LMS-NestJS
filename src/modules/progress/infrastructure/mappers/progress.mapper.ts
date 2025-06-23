import { Progress } from '../../domain/entities/progress.entity';
import { UnitProgress } from '../../domain/entities/unit-progress.entity';
import { TopicProgress } from '../../domain/entities/topic-progress.entity';
import { SubtopicProgress } from '../../domain/entities/subtopic-progress.entity';

export function mapToProgressEntity(doc: any): Progress {
	return new Progress({
		id: doc._id.toString(),
		userId: doc.userId.toString(),
		courseId: doc.courseId.toString(),
		programId: doc.programId.toString(),
		courseSlug: doc.courseSlug,
		enrollmentDate: doc.enrollmentDate,
		overallProgress: doc.overallProgress,
		state: doc.state,
		accessState: doc.accessState,
		units: (doc.units ?? []).map(
			(u) =>
				new UnitProgress({
					unitId: u.unitId,
					unitSlug: u.unitSlug,
					completed: u.completed,
					unlocked: u.unlocked,
					topics: (u.topics ?? []).map(
						(t) =>
							new TopicProgress({
								topicId: t.topicId,
								topicSlug: t.topicSlug,
								completed: t.completed,
								unlocked: t.unlocked,
								progress: t.progress,
								subtopics: (t.subtopics ?? []).map(
									(s) =>
										new SubtopicProgress({
											subtopicId: s.subtopicId,
											subtopicSlug: s.subtopicSlug,
											completed: s.completed,
											unlocked: s.unlocked,
										}),
								),
							}),
					),
				}),
		),
	});
}
