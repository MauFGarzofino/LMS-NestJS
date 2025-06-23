import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { User } from '../domain/user.entity';

export const USERS_REPOSITORY = 'UsersRepository';

export interface UserRepository {
	findAll(page: number, limit: number): Promise<PaginationResult<User>>;
	findOne(id: string): Promise<User>;
	createUser(user: Partial<User>): Promise<User>;
	updateUser(id: string, user: Partial<User>): Promise<User>;
	deleteUser(id: string): Promise<User>;
	findByEmail(email: string): Promise<User | null>;
	updatePassword(userId: string, newPassword: string): Promise<void>;
}
