import { Injectable } from "@nestjs/common";

@Injectable()
export class FindAllCoursesUseCase {
    async execute() {
        return {
            message: "All courses retrieved successfully"
        };
    }
}