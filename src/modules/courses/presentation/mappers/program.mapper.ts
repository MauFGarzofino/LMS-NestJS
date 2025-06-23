import { plainToInstance } from 'class-transformer';
import { Program } from '../../domain/entities/program.entity';
import { GetProgramDto } from '../dtos/program/get-program.dto';

export function mapToGetProgramDto(program: Program): GetProgramDto {
	return plainToInstance(GetProgramDto, program, { excludeExtraneousValues: true });
}
