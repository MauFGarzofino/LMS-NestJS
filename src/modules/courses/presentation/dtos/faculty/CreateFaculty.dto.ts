import { IsArray, IsNotEmpty, IsString } from "class-validator";

export class CreateFacultyDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsString()
    description?: string; 
}