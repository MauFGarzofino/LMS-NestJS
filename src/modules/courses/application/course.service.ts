import { Injectable } from "@nestjs/common";
import { CourseServiceInterface } from "../domain/interfaces/course-repository";
import { Course } from "../domain/entities/course.entity";
import { Topic } from "../domain/entities/topic.entity";
import { Unit } from "../domain/entities/unit.entity";

@Injectable()
export class CourseService implements CourseServiceInterface {
    findAll(): Promise<Course[]> {
        throw new Error("Method not implemented.");
    }
    findById(id: string): Promise<Course | null> {
        throw new Error("Method not implemented.");
    }
    create(course: Course): Promise<Course> {
        throw new Error("Method not implemented.");
    }
    update(id: string, course: Partial<Course>): Promise<Course> {
        throw new Error("Method not implemented.");
    }
    softDelete(id: string): Promise<Course> {
        throw new Error("Method not implemented.");
    }
    findByMajor(majorId: string): Promise<Course[]> {
        throw new Error("Method not implemented.");
    }
    findPublicBasicInfo(): Promise<Pick<Course, "name" | "description" | "image">[]> {
        throw new Error("Method not implemented.");
    }

    // === Métodos para gestionar UNIDADES ===
    addUnit(courseId: string, unit: Unit): Promise<Course> {
        throw new Error("Method not implemented.");
    }
    updateUnit(courseId: string, unitId: string, unit: Partial<Unit>): Promise<Course> {
        throw new Error("Method not implemented.");
    }
    removeUnit(courseId: string, unitId: string): Promise<Course> {
        throw new Error("Method not implemented.");
    }

    // === Métodos para gestionar TÓPICOS embebidos en unidades ===
    addTopic(courseId: string, unitId: string, topic: Topic): Promise<Course> {
        throw new Error("Method not implemented.");
    }
    updateTopic(courseId: string, unitId: string, topicId: string, topic: Partial<Topic>): Promise<Course> {
        throw new Error("Method not implemented.");
    }
    removeTopic(courseId: string, unitId: string, topicId: string): Promise<Course> {
        throw new Error("Method not implemented.");
    }
}