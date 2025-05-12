import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Schema({ _id: false })
export class QuestionOption {
	@Prop({ required: true })
	text: string;

	@Prop({ required: true })
	isCorrect: boolean;
}

@Schema({ _id: false })
export class Question {
	@Prop({ required: true })
	questionText: string;

	@Prop({ type: [QuestionOption], required: true })
	options: QuestionOption[];
}

@Schema({ timestamps: true })
export class Quiz {
	@Prop({ required: true })
	title: string;

	@Prop({ type: [Question], required: true })
	questions: Question[];

	@Prop({ default: true })
	isActive: boolean;

	@Prop()
	createdBy: string; // opcional
}

export type QuizDocument = Quiz & Document;
export const QuizSchema = SchemaFactory.createForClass(Quiz);
export type QuizModel = Model<QuizDocument>;
