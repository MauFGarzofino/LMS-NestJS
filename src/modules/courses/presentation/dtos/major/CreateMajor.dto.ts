import { IsNotEmpty, IsString, IsOptional } from "class-validator";

export class CreateMajorDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    image?: string;
}
