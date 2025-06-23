import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class PublicCourseDto {
	@Expose()
	slug: string;

	@ApiProperty({ example: 'Ecuaciones Diferenciales' })
	@Expose()
	name: string;

	@ApiProperty({
		example: 'Curso introductorio sobre ecuaciones diferenciales',
		required: false,
	})
	@Expose()
	description?: string;

	@ApiProperty({ example: 'https://example.com/portada.jpg', required: false })
	@Expose()
	headerImage?: string;

	@ApiProperty({ example: 'Ing. Juan Pérez', required: false })
	@Expose()
	teacherName?: string;
}
