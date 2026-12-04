import { ApiProperty } from '@nestjs/swagger';

export class TopicProgressResponseDto {

  @ApiProperty({
    example: 'ABCDE_TEMA_KLMNOPQRST',
    description: 'ID personalizado del topic',
  })
  topic_id: string;

  @ApiProperty({ example: 'introduccion-a-la-logica' })
  topic_slug: string;

  @ApiProperty({ example: false })
  completed: boolean;

  @ApiProperty({ example: false })
  unlocked: boolean;

  @ApiProperty({ example: '2025-07-16T18:23:00.000Z', nullable: true })
  completedAt?: Date| null;
}
