import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EnrollInCourseDto {
  @ApiProperty({ example: 'ABC123', description: 'Código único de matrícula del curso' })
  @IsString()
  code: string;
}
