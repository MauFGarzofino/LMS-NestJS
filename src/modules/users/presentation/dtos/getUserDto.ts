import { Expose } from 'class-transformer';

export class GetUserDto {
    @Expose()
    id: string;

    @Expose()
    firstName: string;

    @Expose()
    lastName: string;

    @Expose()
    email: string;

    @Expose()
    ci: string;

    @Expose()
    dob: Date;

    @Expose()
    roles: string[];

    @Expose()
    isActive: boolean;

    @Expose()
    createdAt: Date;

    @Expose()
    updatedAt: Date;
}
