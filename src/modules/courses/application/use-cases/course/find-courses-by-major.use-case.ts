import { Injectable } from "@nestjs/common";

@Injectable()
export class FindCoursesByMajorUseCase {
    async execute() {
        return {
            message: "Courses found successfully"
        };
    }
}