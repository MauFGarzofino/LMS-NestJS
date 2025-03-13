import { IsNotEmpty, IsString, IsMongoId } from "class-validator";

export class CreateMajorDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsMongoId() //
    facultyId: string;

    @IsString()
    description?: string;

    @IsString()
    image?: string;
}
