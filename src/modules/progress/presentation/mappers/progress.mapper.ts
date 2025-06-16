import { Progress } from '../../domain/entities/progress.entity';
import { ProgressResponseDto } from '../dtos/progress-response.dto';

// export function mapToProgressResponseDto(progress: Progress): ProgressResponseDto {
// 	return {
// 		id: progress.id,
// 		userId: progress.userId,
// 		courseId: progress.courseId,
// 		programId: progress.programId,
// 		enrollmentDate: progress.enrollmentDate,
// 		overallProgress: progress.overallProgress,
// 		units: progress.units.map((unit) => ({
// 			unitId: unit.unitId,
// 			completed: unit.completed,
// 			topics: unit.topics.map((topic) => ({
// 				topicId: topic.topicId,
// 				completed: topic.completed,
// 				progress: topic.progress ?? 0,
// 				subtopics:
// 					topic.subtopics?.map((sub) => ({
// 						subtopicId: sub.subtopicId,
// 						completed: sub.completed,
// 					})) ?? [],
// 			})),
// 		})),
// 	};
// }
