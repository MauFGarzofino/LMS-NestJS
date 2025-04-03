import { Injectable } from "@nestjs/common";
import { Major } from "../domain/entities/major.entity";
import { MajorServiceInterface } from "../domain/interfaces/major-repository";

@Injectable()
export class MajorService implements MajorServiceInterface {
    findAll(): Promise<Major[]> {
        throw new Error("Method not implemented.");
    }
    findById(id: string): Promise<Major | null> {
        throw new Error("Method not implemented.");
    }
    create(major: Major): Promise<Major> {
        throw new Error("Method not implemented.");
    }
    update(id: string, major: Partial<Major>): Promise<Major> {
        throw new Error("Method not implemented.");
    }
    softDelete(id: string): Promise<Major> {
        throw new Error("Method not implemented.");
    }
    existsByCode(code: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}