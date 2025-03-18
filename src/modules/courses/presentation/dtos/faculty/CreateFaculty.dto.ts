import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateFacultyDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}
