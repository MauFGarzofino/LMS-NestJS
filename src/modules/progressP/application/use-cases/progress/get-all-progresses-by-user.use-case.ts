// src/modules/progress/application/use-cases/progress/get-all-progresses-by-user.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import { Progress } from '../../../domain/progress.entity';
import {
  PROGRESS_REPOSITORY,
  ProgressRepository,
} from '../../../domain/progress-repository';

@Injectable()
export class GetAllProgressesByUserUseCase {
  constructor(
    @Inject(PROGRESS_REPOSITORY)
    private readonly progressRepo: ProgressRepository,
  ) {}

  async execute(userId: string): Promise<Progress[]> {
    return this.progressRepo.getAllProgressesByUser(userId);
  }
}
