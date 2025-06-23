import { Faculty } from "../../domain/entities/faculty.entity";
import { GetFacultyDto } from "../dtos/faculty/get-faculty.dto";

export function mapToGetFacultyDto(faculty: Faculty): GetFacultyDto {
	return {
		id: faculty.id!,
		name: faculty.name,
		shortName: faculty.shortName,
		shieldUrl: faculty.shieldUrl,
		isActive: faculty.isActive,
	};
}
