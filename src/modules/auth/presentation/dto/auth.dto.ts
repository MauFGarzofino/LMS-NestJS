import { Transform } from "class-transformer";
import { IsEmail, IsString } from "class-validator";
import { lowerCaseTransformer } from "src/utils/transformers/lower-case.transformer";

export class AuthPayloadDto {
    @IsEmail({}, { message: 'Invalid email format' })
    @Transform(lowerCaseTransformer)
    email: string;

    @IsString()
    password: string;
}