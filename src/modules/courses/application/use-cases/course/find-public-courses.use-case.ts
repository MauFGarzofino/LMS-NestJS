import { Injectable } from "@nestjs/common";

@Injectable()
export class FindPublicCoursesUseCase {
    async execute() {
        return {
            message: "Public courses found successfully"
        };
    }
}