import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { CreateUserDto } from "../../presentation/dtos/CreateUser.dto";
import { User } from "../../domain/user.entity";
import { UserRepository } from "../../domain/user-repository";
import { InjectModel } from "@nestjs/mongoose";
import { UserModel } from "../schemas/User.schema";
import { mapToUser } from "../mappers/user.mapper";
import { UpdateUserDto } from "../../presentation/dtos/UpdateUser.dto";
import { Types } from "mongoose";

interface PaginationResult<T> {
    results: T[];
    totalCount: number;
}


@Injectable()
export class MongoUserRepository implements UserRepository {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: UserModel
    ) { }

    async findAll(page: number, limit: number): Promise<PaginationResult<User>> {
        const skip = (page - 1) * limit;

        const [users, totalCount] = await Promise.all([
            this.userModel
                .find({ isActive: true })
                .skip(skip)
                .limit(limit)
                .lean()
                .then((docs) => docs.map(mapToUser)),

            this.userModel.countDocuments({ isActive: true }),
        ]);

        return { results: users, totalCount };
    }

    async findOne(id: string): Promise<User> {
        const user = await this.userModel.findOne({ _id: new Types.ObjectId(id) }).lean();

        if (!user || !user.isActive) {
            throw new NotFoundException("User not found");
        }

        return mapToUser(user);
    }

    async createUser(createUserDto: CreateUserDto): Promise<User> {
        const userCreated = await new this.userModel(createUserDto).save();

        return mapToUser(userCreated);
    }

    async updateUser(id: string, updateUserDto: UpdateUserDto): Promise<User> {
        const updatedUser = await this.userModel.findByIdAndUpdate(
            id,                  // ID del usuario a actualizar
            updateUserDto,       // Campos a actualizar
            { new: true, runValidators: true } // Retorna el documento actualizado y aplica validaciones
        ).lean();

        if (!updatedUser) {
            throw new NotFoundException("User not found");
        }

        return mapToUser(updatedUser);
    }

    async deleteUser(id: string): Promise<User> {
        const userToDelete = await this.userModel.findById(id).lean();
        if (!userToDelete) {
            throw new NotFoundException("User not found");
        }

        const now = new Date();

        const updatedUser = await this.userModel.findByIdAndUpdate(
            id,
            {
                isActive: false,
                email: userToDelete.email + "_deleted",
                ci: userToDelete.ci + "_deleted",
                deletedAt: now
            },
            { new: true }
        );

        if (!updatedUser) {
            throw new NotFoundException("User not found");
        }

        return mapToUser(updatedUser);
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = await this.userModel.findOne({ email, isActive: true }).lean();
        return user ? mapToUser(user) : null;
    }
}