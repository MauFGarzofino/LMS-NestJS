import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";
import { CreateMajorDto } from "../major/CreateMajor.dto";

export class CreateFacultyDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsString()
    description?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateMajorDto)
    majors: CreateMajorDto[];
}