import { plainToInstance } from 'class-transformer';
import { User } from '../../domain/user.entity';
import { GetUserDto } from '../dtos/get-user.dto';

export function mapToGetUserDto(user: User): GetUserDto {
	return plainToInstance(GetUserDto, user, { excludeExtraneousValues: true });
}
