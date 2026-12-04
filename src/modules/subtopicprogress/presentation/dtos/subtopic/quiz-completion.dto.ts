import { ApiProperty } from '@nestjs/swagger';

export class QuizCompletionPayloadDto {
	@ApiProperty({ type: 'number', example: 85 })
	payload: {
		score: number;
	};
}
