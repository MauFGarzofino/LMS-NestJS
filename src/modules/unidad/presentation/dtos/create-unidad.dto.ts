import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsInt, Min, IsUUID, IsOptional } from 'class-validator';

export class CreateUnidadDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  order: number;

  @ApiProperty({ description: 'ID del curso al que pertenece la unidad' })
  @IsUUID('4')
  courseId: string;
}