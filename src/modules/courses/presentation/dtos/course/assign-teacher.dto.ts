import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsMongoId } from 'class-validator';

export class AssignTeacherDto {
	@ApiProperty({ example: '665e9c13c8491e30ddf6e7b1', description: 'ID del docente a asignar' })
	@IsNotEmpty()
	@IsMongoId({
		message: 'Debe proporcionar un ID válido',
	})
	teacherId: string;
}
