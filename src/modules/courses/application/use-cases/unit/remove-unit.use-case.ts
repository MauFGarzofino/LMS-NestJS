import { Injectable } from "@nestjs/common";

@Injectable()
export class RemoveUnitUseCase {
    async execute() {
        return {
            message: "Unit removed successfully"
        };
    }
}