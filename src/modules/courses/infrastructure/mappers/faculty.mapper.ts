import { Faculty } from "../../domain/entities/faculty.entity";

export function mapToFaculty(rawFaculty): Faculty {
    const faculty = new Faculty();

    faculty.id = rawFaculty._id.toString();
    faculty.name = rawFaculty.name;
    faculty.description = rawFaculty.description;
    faculty.isActive = rawFaculty.isActive;

    faculty.majors = rawFaculty.majors?.map(major => ({
        id: major._id?.toString() || "",
        name: major?.name || "",
        description: major?.description || "",
        image: major?.image || "",
    })) || [];

    faculty.createdAt = rawFaculty.createdAt;
    faculty.updatedAt = rawFaculty.updatedAt;

    return faculty;
}

export function mapToFacultySimple(rawFaculty): Faculty {
    const faculty = new Faculty();

    faculty.id = rawFaculty._id.toString();
    faculty.name = rawFaculty.name;
    faculty.description = rawFaculty.description;
    faculty.isActive = rawFaculty.isActive;

    faculty.majorIds = rawFaculty.majors?.map(major => major.toString()) || [];

    faculty.createdAt = rawFaculty.createdAt;
    faculty.updatedAt = rawFaculty.updatedAt;

    return faculty;
}
