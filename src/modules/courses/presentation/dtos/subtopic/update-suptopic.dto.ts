import { IsOptional } from 'class-validator';
import { CreateSubtopicDto } from './create-subtopic.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateSubtopicDto extends CreateSubtopicDto {
	@ApiPropertyOptional({ example: 1 })
	@IsOptional()
	//@IsNumber()
	order?: number;
}

// Por usar formulario toma los inputs como strings ?
