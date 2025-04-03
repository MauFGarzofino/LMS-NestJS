import { Injectable } from "@nestjs/common";

@Injectable()
export class SoftDeleteCourseUseCase {
    async execute() {
        return {
            message: "Course soft-deleted successfully"
        };
    }
}