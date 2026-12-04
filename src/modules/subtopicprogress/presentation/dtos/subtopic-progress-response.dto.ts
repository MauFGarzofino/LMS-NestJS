import { Expose, Type } from 'class-transformer';

export class SubtopicProgressResponseDto {
  @Expose()
  subtopicId: string;

  @Expose()
  subtopicSlug: string;

  @Expose()
  completed: boolean;

  @Expose()
  unlocked: boolean;

  @Expose()
  @Type(() => Date)
  completedAt?: Date;
}
