import { Transform } from "class-transformer";
import { IsOptional, IsString } from "class-validator";
import { lowerCaseTransformer } from "src/utils/transformers/lower-case.transformer";

export class UpdateMajorDto {
    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    facultyName?: string;

    @IsOptional()
    @IsString()
    @Transform(lowerCaseTransformer)
    code?: string;

    @IsOptional()
    @IsString()
    image?: string;
}
