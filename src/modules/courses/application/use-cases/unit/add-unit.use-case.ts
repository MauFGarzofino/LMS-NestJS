import { Injectable } from "@nestjs/common";

@Injectable()
export class AddUnitUseCase {
    async execute() {
        return {
            message: "Unit added successfully"
        };
    }
}