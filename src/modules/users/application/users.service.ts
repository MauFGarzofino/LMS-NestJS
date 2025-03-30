import { Inject, Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { User } from "../domain/user.entity";
import { CreateUserDto } from "../presentation/dtos/CreateUser.dto";
import { UserRepository, USERS_REPOSITORY } from "../domain/user-repository";
import { hash } from "bcrypt";
import { InfinityPaginationResponseDto } from "src/utils/dtos/infinity-pagination-response.dto";
import { infinityPagination } from "src/utils/infinity-pagination";
import { UpdateUserDto } from "../presentation/dtos/UpdateUser.dto";

@Injectable()
export class UsersService {
    constructor(
        @Inject(USERS_REPOSITORY)
        private readonly userRepository: UserRepository
    ) { }

    async findAll(page: number, limit: number): Promise<InfinityPaginationResponseDto<User>> {
        const data = await this.userRepository.findAll(page, limit);
        return infinityPagination(data, { page, limit });
    }

    async findOne(id: string): Promise<User> {
        return await this.userRepository.findOne(id);
    }

    async createUser(createUserDto: CreateUserDto): Promise<User> {
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = await hash(createUserDto.password, salt);

        const user: Partial<User> = {
            firstName: createUserDto.firstName,
            lastName: createUserDto.lastName,
            email: createUserDto.email,
            ci: createUserDto.ci,
            dob: createUserDto.dob,
            password: hashedPassword,
            roles: createUserDto.roles || [],
            isActive: true
        };

        return this.userRepository.createUser(user);
    }

    async updateUser(id: string, updateUserDto: UpdateUserDto): Promise<User> {
        return await this.userRepository.updateUser(id, updateUserDto);
    }

    async deleteUser(id: string): Promise<User> {
        return await this.userRepository.deleteUser(id);
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findByEmail(email);
    }
}