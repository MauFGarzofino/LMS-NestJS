import { Injectable } from "@nestjs/common";

@Injectable()
export class RemoveTopicUseCase {
    async execute() {
        return {
            message: "Topic removed successfully"
        };
    }
}