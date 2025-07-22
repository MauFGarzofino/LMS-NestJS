// src/modules/progress/application/use-case/side-bar/find-progress-by-acronym.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import {
  PROGRESS_REPOSITORY,
  ProgressRepository,
} from '../../../domain/progress-repository';
import { SidebarCourseDto } from '../../../presentation/dtos/side-bar-courses.dto';

@Injectable()
export class FindSidebarCoursesByProgramUseCase {
  constructor(
    @Inject(PROGRESS_REPOSITORY)
    private readonly progressRepository: ProgressRepository,
  ) {}

  async execute(userId: string, programAcronym: string): Promise<SidebarCourseDto[]> {
    return this.progressRepository.findSidebarProgressByProgramAcronym(userId, programAcronym);
  }
}
