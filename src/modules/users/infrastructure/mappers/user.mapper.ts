import { User } from '../../domain/user.entity';
import { UserDocument } from '../schemas/User.schema';

export function mapToUser(rawUser: UserDocument): User {
	return new User({
		id: rawUser._id.toString(),
		firstName: rawUser.firstName,
		lastName: rawUser.lastName,
		email: rawUser.email,
		photoUrl: rawUser.photoUrl,
		ci: rawUser.ci,
		cu: rawUser.cu,
		birthDate: rawUser.birthDate,
		password: rawUser.password,
		roles: rawUser.roles,
		phone: rawUser.phone,
		city: rawUser.city,
		country: rawUser.country,
		isActive: rawUser.isActive,
		createdAt: rawUser.createdAt,
		updatedAt: rawUser.updatedAt,
		deletedAt: rawUser.deletedAt,
	});
}
