import { Transform } from 'class-transformer';
import { CreateUserDto } from './create-user.dto';
import { PartialType, OmitType, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

// export class UpdateUserDto extends PartialType(
// 	OmitType(CreateUserDto, ['password'] as const),
// ) {
// 	@ApiPropertyOptional({
// 		description: 'Indica si se debe asignar una contraseña por defecto',
// 	})
// 	@IsOptional()
// 	@IsBoolean()
// 	@Transform(({ value }) => value === 'true')
// 	defaultPassword?: boolean ;
// }
export class UpdateUserDto extends PartialType(CreateUserDto) {
	@ApiPropertyOptional({
		description: 'Indica si se debe asignar una contraseña por defecto',
		type: Boolean,
	})
	@IsOptional()
	@IsBoolean()
	@Transform(({ value }) => {
		if (value === 'true') return true;
		if (value === 'false') return false;
		return value;
	})
	defaultPassword?: boolean;
}