import { Expose, Type } from 'class-transformer';
import { SubtopicType, SubtopicCompletionType } from '../../domain/subtopic.enums';
import { Question } from 'src/modules/question/domain/question.entity';
import { Topic } from 'src/modules/topic/domain/topic.entity';

export class GetSubtopicDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  slug: string;

  @Expose()
  description?: string;

  @Expose()
  order: number;

  @Expose()
  type: SubtopicType;

  @Expose()
  completionType: SubtopicCompletionType;

  @Expose()
  videoUrl?: string;

  @Expose()
  downloadUrl?: string;

  @Expose()
  content?: string;

  @Expose()
  topicId: string;

  // Si quieres incluir detalles del topic (opcional)
  @Expose()
  @Type(() => TopicSummaryDto)
  topic?: TopicSummaryDto;

  // Si quieres incluir preguntas asociadas (opcional)
  @Expose()
  @Type(() => QuestionSummaryDto)
  questions?: QuestionSummaryDto[];
}

class TopicSummaryDto {
  @Expose()
  id: string;

  @Expose()
  title: string;
}

class QuestionSummaryDto {
  @Expose()
  id: string;

  @Expose()
  statement: string;
}
