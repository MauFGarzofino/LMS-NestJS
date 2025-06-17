import { plainToInstance } from 'class-transformer';
import { Progress } from '../../domain/entities/progress.entity';
import { ProgressResponseDto } from '../dtos/progress-response.dto';

export function mapToProgressResponseDto(progress: Progress): ProgressResponseDto {
	return plainToInstance(ProgressResponseDto, {
		id: progress.id,
		userId: progress.userId,
		courseId: progress.courseId,
		enrollmentDate: progress.enrollmentDate,
		overallProgress: progress.overallProgress,
		units: progress.units.map((unit) => ({
			unitId: unit.unitId,
			completed: unit.completed,
			unlocked: unit.unlocked,
			topics: unit.topics.map((topic) => ({
				topicId: topic.topicId,
				completed: topic.completed,
				unlocked: topic.unlocked,
				progress: topic.progress ?? 0,
				subtopics: topic.subtopics?.map((sub) => ({
					subtopicId: sub.subtopicId,
					completed: sub.completed,
					unlocked: sub.unlocked,
				})),
			})),
		})),
	});
}
