import { Injectable } from '@nestjs/common';
import { CourseServiceInterface } from '../../domain/interfaces/course-service.interface';
import { MongoCourseRepository } from './mongo-course-repository';
import { MongoTopicRepository } from './mongo-topic-repository';
import { MongoUnitRepository } from './mongo-unit-repository';
import { Course } from '../../domain/entities/course.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { PublicCourseInfo } from 'src/utils/types/public-course-info.type';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import { PublicQuiz, Quiz } from '../../domain/entities/quiz.entity';
import { MongoQuizRepository } from './mongo-quiz-repository';

@Injectable()
export class MongoCourseService implements CourseServiceInterface {
	constructor(
		private readonly courseRepo: MongoCourseRepository,
		private readonly unitRepo: MongoUnitRepository,
		private readonly topicRepo: MongoTopicRepository,
		private readonly quizRepo: MongoQuizRepository,
	) {}
	// Delegar curso
	findAll(pagination): Promise<PaginationResult<Course>> {
		return this.courseRepo.findAll(pagination);
	}

	findById(id: string) {
		return this.courseRepo.findById(id);
	}

	create(course, code) {
		return this.courseRepo.create(course, code);
	}

	update(id, data) {
		return this.courseRepo.update(id, data);
	}

	softDelete(id) {
		return this.courseRepo.softDelete(id);
	}

	findByMajor(programId) {
		return this.courseRepo.findByMajor(programId);
	}

	findPublicCoursesFiltered(filters): Promise<PaginationResult<PublicCourseInfo>> {
		return this.courseRepo.findPublicCoursesFiltered(filters);
	}

	findManyByIds(coursesIds: string[]): Promise<LiteCourseInfo[]> {
		return this.courseRepo.findManyByIds(coursesIds);
	}

	// Delegar unidad
	addUnit(courseId, unit) {
		return this.unitRepo.addUnit(courseId, unit);
	}

	updateUnit(courseId, unitId, unit) {
		return this.unitRepo.updateUnit(courseId, unitId, unit);
	}

	removeUnit(courseId, unitId) {
		return this.unitRepo.removeUnit(courseId, unitId);
	}

	// Delegar tópico
	addTopic(courseId, unitId, topic) {
		return this.topicRepo.addTopic(courseId, unitId, topic);
	}

	updateTopic(courseId, unitId, topicId, topic) {
		return this.topicRepo.updateTopic(courseId, unitId, topicId, topic);
	}

	removeTopic(courseId, unitId, topicId) {
		return this.topicRepo.removeTopic(courseId, unitId, topicId);
	}

	findEnrollmentCodeByCode(code: string) {
		return this.courseRepo.findEnrollmentCodeByCode(code);
	}

	// Delegar quiz
	createQuiz(quiz: Quiz): Promise<Quiz> {
		return this.quizRepo.createQuiz(quiz);
	}
	findQuizById(id: string): Promise<Quiz | null> {
		return this.quizRepo.findQuizById(id);
	}
	findPublicById(id: string): Promise<PublicQuiz | null> {
		return this.quizRepo.findPublicById(id);
	}
	updateQuiz(id: string, quiz: Partial<Quiz>): Promise<Quiz | null> {
		return this.quizRepo.updateQuiz(id, quiz);
	}
	deleteQuiz(id: string): Promise<boolean> {
		return this.quizRepo.deleteQuiz(id);
	}
	assignTeacher(courseId: string, teacherId: string): Promise<Course> {
		return this.courseRepo.assignTeacher(courseId, teacherId);
	}
	unassignTeacher(courseId: string): Promise<Course> {
		return this.courseRepo.unassignTeacher(courseId);
	}

	findGroupedByAcademicLevel(programId: string): Promise<{
		groupBy: string;
		data: {
			academicLevel: number;
			courses: LiteCourseInfo[];
		}[];
	}> {
		return this.courseRepo.findGroupedByAcademicLevel(programId);
	}
}
