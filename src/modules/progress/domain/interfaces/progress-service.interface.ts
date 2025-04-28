import { ProgressRepositoryInterface } from './progress-repository';
import { UnitProgressRepositoryInterface } from './unit-progress-repository';
import { TopicProgressRepositoryInterface } from './topic-progress-repository';

export const PROGRESS_REPOSITORY = 'ProgressRepository';

export interface ProgressServiceInterface
	extends ProgressRepositoryInterface,
		UnitProgressRepositoryInterface,
		TopicProgressRepositoryInterface {}
