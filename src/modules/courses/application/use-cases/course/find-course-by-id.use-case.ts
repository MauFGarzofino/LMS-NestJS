import { Injectable } from "@nestjs/common";

@Injectable()
export class FindCourseByIdUseCase {
    async execute() {
        return {
            message: "Course found successfully"
        };
    }
}