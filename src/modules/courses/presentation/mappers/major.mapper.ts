import { plainToInstance } from "class-transformer";
import { Major } from "../../domain/entities/major.entity";
import { GetMajorDto } from "../dtos/major/getMajor.dto";

export function mapToGetMajorDto(major: Major): GetMajorDto {
    return plainToInstance(GetMajorDto, major, { excludeExtraneousValues: true });
}
