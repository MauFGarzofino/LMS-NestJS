import { Faculty } from "../domain/faculty.entity";
import { GetFacultyDto } from "./dtos/get-faculty.dto";


export function mapToGetFacultyDto(faculty: Faculty): GetFacultyDto {
    return {
        id: faculty.id!,
        name: faculty.name,
        shortName: faculty.shortName,
        shieldImage: faculty.shieldImage,
        isActive: faculty.isActive,
    };
}
