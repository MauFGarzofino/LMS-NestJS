import { Injectable } from "@nestjs/common";

@Injectable()
export class UpdateTopicUseCase {
    async execute() {
        return {
            message: "Topic updated successfully"
        };
    }
}