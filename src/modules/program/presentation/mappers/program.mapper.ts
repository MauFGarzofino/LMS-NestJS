import { plainToInstance } from 'class-transformer';
import { GetProgramDto } from '../dtos/get-program.dto';
import { Program } from '../../domain/program.entity';

export function mapToGetProgramDto(program: Program): GetProgramDto {
    return plainToInstance(GetProgramDto, program, { excludeExtraneousValues: true });
}
