import { CreateUserDto } from "./CreateUser.dto";
import { OmitType, PartialType } from "@nestjs/mapped-types";

export class UpdateUserDto extends PartialType(
    OmitType(CreateUserDto, ["password"] as const) // ominitimos pwd
) { }
