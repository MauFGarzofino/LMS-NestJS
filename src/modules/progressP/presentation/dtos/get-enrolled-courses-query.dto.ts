import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class GetEnrolledCoursesQueryDto {
  @ApiProperty({
    description: 'Filtrar por estado del progreso del curso (opcional)',
    example: 'En progreso',
    required: false,
  })
  @IsOptional()
  @IsString()
  state?: 'En progreso' | 'Finalizado';
}
