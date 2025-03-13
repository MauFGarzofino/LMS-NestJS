import { Course } from "../entities/course.entity";

export const COURSES_REPOSITORY = "CoursesRepository";

export interface CourseRepository {
    findAll(): Promise<Course[]>;
    findOne(id: string): Promise<Course>;
    createCourse(course: Partial<Course>): Promise<Course>;
    updateCourse(id: string, course: Partial<Course>): Promise<Course>;
    softDeleteCourse(id: string): Promise<Course>;
}