import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class unlockTopicDto {
	@ApiProperty({
		example: 'ind',
		description: 'Acrónimo del programa académico',
	})
	@IsString()
	programAcronym: string;

	@ApiProperty({
		example: 'calculo-i',
		description: 'Slug del curso',
	})
	@IsString()
	courseSlug: string;

	@ApiProperty({
		example: 'unit-1',
		description: 'Slug de la unidad',
	})
	@IsString()
	unitSlug: string;

	@ApiProperty({
		example: 'introduccion-a-la-logica',
		description: 'Slug del tópico',
	})
	@IsString()
	topicSlug: string;
}
