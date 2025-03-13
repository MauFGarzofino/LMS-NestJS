import { PartialType } from "@nestjs/mapped-types";
import { CreateMajorDto } from "./CreateMajor.dto";

export class UpdateMajorDto extends PartialType(CreateMajorDto) { }