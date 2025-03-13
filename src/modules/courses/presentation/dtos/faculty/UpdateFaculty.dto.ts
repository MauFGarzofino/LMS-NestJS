import { PartialType } from "@nestjs/mapped-types";
import { CreateFacultyDto } from "./CreateFaculty.dto";

export class UpdateFacultyDto extends PartialType(CreateFacultyDto) { }