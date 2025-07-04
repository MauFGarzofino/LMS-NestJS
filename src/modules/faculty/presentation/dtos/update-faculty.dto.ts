import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateFacultyDto {
	@ApiPropertyOptional({ example: 'Facultad de Humanidades' })
	@IsOptional()
	@IsString()
	name?: string;

	@ApiPropertyOptional({ example: 'FH' })
	@IsOptional()
	@IsString()
	shortName?: string;

	@ApiPropertyOptional({ example: 'https://example.com/escudo-humanidades.png' })
	@IsOptional()
	@IsString()
	shieldImage?: string;
}
