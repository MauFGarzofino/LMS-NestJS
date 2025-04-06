import { Transform } from "class-transformer";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { lowerCaseTransformer } from "src/utils/transformers/lower-case.transformer";

export class CreateMajorDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsNotEmpty()
    @IsString()
    facultyName: string;

    @IsNotEmpty()
    @IsString()
    @Transform(lowerCaseTransformer)
    code: string;

    @IsOptional()
    @IsString()
    image?: string;
}