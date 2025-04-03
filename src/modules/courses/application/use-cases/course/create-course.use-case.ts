import { Injectable } from "@nestjs/common";

@Injectable()
export class CreateCourseUseCase {
    async execute() {
        return {
            message: "Course created successfully"
        }
    }
}