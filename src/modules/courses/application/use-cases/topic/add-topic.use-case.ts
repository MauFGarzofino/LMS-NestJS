import { Injectable } from "@nestjs/common";

@Injectable()
export class AddTopicUseCase {
    async execute() {
        return {
            message: "Topic added successfully"
        };
    }
}