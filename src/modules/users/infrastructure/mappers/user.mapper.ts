import { User } from "../../domain/user.entity";
import { UserDocument } from "../schemas/User.schema";

export function mapToUser(rawUser: UserDocument): User {
    const user = new User();

    user.id = rawUser._id.toString();
    user.firstName = rawUser.firstName;
    user.lastName = rawUser.lastName;
    user.fullName = rawUser.fullName;
    user.ci = rawUser.ci;
    user.dob = rawUser.dob;
    user.email = rawUser.email;
    user.password = rawUser.password;
    user.roles = rawUser.roles;
    user.isActive = rawUser.isActive;
    user.createdAt = rawUser.createdAt;
    user.updatedAt = rawUser.updatedAt;
    user.deletedAt = rawUser.deletedAt;

    return user;
}