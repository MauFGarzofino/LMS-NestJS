import { User } from "../domain/user.entity";

export const USERS_REPOSITORY = 'UsersRepository';

interface PaginationResult<T> {
    results: T[];
    totalCount: number;
}

export interface UserRepository {
    findAll(page: number, limit: number): Promise<PaginationResult<User>>;
    findOne(id: string): Promise<User>;
    createUser(user: Partial<User>): Promise<User>;
    updateUser(id: string, user: Partial<User>): Promise<User>;
    deleteUser(id: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
}