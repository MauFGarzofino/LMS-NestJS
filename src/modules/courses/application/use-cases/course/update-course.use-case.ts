import { Injectable } from "@nestjs/common";

@Injectable()
export class UpdateCourseUseCase {
    async execute() {
        return {
            message: "Course updated successfully"
        };
    }
}