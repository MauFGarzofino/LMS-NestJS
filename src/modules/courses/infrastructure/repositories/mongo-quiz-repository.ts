import { InjectModel } from '@nestjs/mongoose';
import { QuizRepositoryInterface } from '../../domain/interfaces/quiz-repositoy';
import { PublicQuiz, Quiz } from '../../domain/entities/quiz.entity';
import { QuizModel } from '../schemas/quiz.schema';
import { Types } from 'mongoose';
import { NotFoundException } from '@nestjs/common';

export class MongoQuizRepository implements QuizRepositoryInterface {
	constructor(
		@InjectModel(Quiz.name)
		private readonly quizModel: QuizModel,
	) {}

	async createQuiz(quiz: Quiz): Promise<Quiz> {
		const created = await this.quizModel.create({
			title: quiz.title,
			isActive: quiz.isActive,
			createdBy: quiz.createdBy,
			questions: quiz.questions.map((q) => ({
				questionText: q.questionText,
				options: q.options.map((opt) => ({
					text: opt.text,
					isCorrect: opt.isCorrect,
				})),
			})),
		});

		return new Quiz({
			_id: created._id.toString(),
			title: created.title,
			isActive: created.isActive,
			createdBy: created.createdBy,
			questions: created.questions,
		});
	}

	async findQuizById(id: string): Promise<Quiz | null> {
		if (!Types.ObjectId.isValid(id)) return null;

		const doc = await this.quizModel.findById(id).lean();
		if (!doc) return null;

		return new Quiz({
			_id: doc._id.toString(),
			title: doc.title,
			isActive: doc.isActive,
			createdBy: doc.createdBy,
			questions: doc.questions,
		});
	}

	async findPublicById(id: string): Promise<PublicQuiz | null> {
		if (!Types.ObjectId.isValid(id)) return null;

		const doc = await this.quizModel.findById(id).lean();
		if (!doc) return null;

		return new PublicQuiz({
			_id: doc._id.toString(),
			title: doc.title,
			isActive: doc.isActive,
			questions: doc.questions.map((q) => ({
				questionText: q.questionText,
				options: q.options.map((opt) => ({
					text: opt.text,
				})),
			})),
		});
	}

	async updateQuiz(id: string, quiz: Partial<Quiz>): Promise<Quiz | null> {
		if (!Types.ObjectId.isValid(id)) return null;

		const updated = await this.quizModel
			.findByIdAndUpdate(
				id,
				{
					$set: {
						...(quiz.title && { title: quiz.title }),
						...(quiz.isActive !== undefined && { isActive: quiz.isActive }),
						...(quiz.questions && {
							questions: quiz.questions.map((q) => ({
								questionText: q.questionText,
								options: q.options.map((opt) => ({
									text: opt.text,
									isCorrect: opt.isCorrect,
								})),
							})),
						}),
					},
				},
				{ new: true, runValidators: true },
			)
			.lean();

		if (!updated) throw new NotFoundException('No se encontró el quiz');

		return new Quiz({
			_id: updated._id.toString(),
			title: updated.title,
			isActive: updated.isActive,
			createdBy: updated.createdBy,
			questions: updated.questions,
		});
	}

	async deleteQuiz(id: string): Promise<boolean> {
		if (!Types.ObjectId.isValid(id)) return false;

		const result = await this.quizModel.findByIdAndDelete(id);
		return !!result;
	}
}
