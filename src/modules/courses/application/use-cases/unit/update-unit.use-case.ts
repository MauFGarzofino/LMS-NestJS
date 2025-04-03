import { Injectable } from "@nestjs/common";

@Injectable()
export class UpdateUnitUseCase {
    async execute() {
        return {
            message: "Unit updated successfully"
        };
    }
}