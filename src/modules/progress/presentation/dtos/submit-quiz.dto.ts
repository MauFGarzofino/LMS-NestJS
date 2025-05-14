import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested, IsNumber, Min } from 'class-validator';

export class SubmitQuizDto {
	@ApiProperty({
		example: [
			{ questionIndex: 0, selectedOptionIndex: 2 },
			{ questionIndex: 1, selectedOptionIndex: 0 },
		],
	})
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => SelectedAnswerDto)
	answers: SelectedAnswerDto[];
}

export class SelectedAnswerDto {
	@ApiProperty()
	@IsNumber()
	@Min(0)
	questionIndex: number;

	@ApiProperty()
	@IsNumber()
	@Min(0)
	selectedOptionIndex: number;
}
