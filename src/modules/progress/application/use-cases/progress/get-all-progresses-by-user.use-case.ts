// application/use-cases/progress/get-all-progresses-by-user.use-case.ts
import { Inject, Injectable } from '@nestjs/common';
import { Progress } from 'src/modules/progress/domain/entities/progress.entity';
import {
	PROGRESS_REPOSITORY,
	ProgressRepositoryInterface,
} from 'src/modules/progress/domain/interfaces/progress-repository';

@Injectable()
export class GetAllProgressesByUserUseCase {
	constructor(
		@Inject(PROGRESS_REPOSITORY)
		private readonly progressRepo: ProgressRepositoryInterface,
	) {}

	async execute(userId: string): Promise<Progress[]> {
		return this.progressRepo.getAllProgressesByUser(userId);
	}
}
