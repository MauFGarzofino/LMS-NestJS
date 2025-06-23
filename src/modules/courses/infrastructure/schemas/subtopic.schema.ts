import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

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
	title: string;

	@Prop({ required: true })
	questionText: string;

	@Prop({ type: [QuestionOption], required: true })
	options: QuestionOption[];
}

@Schema()
export class Subtopic {
	@Prop({ required: false })
	slug: string;

	@Prop({ required: true })
	title: string;

	@Prop({ required: false })
	description?: string;

	@Prop()
	order: number;

	@Prop({ enum: ['text', 'video', 'quiz', 'download'], required: true })
	type: 'text' | 'video' | 'quiz' | 'download';

	@Prop({ enum: ['automatic', 'quiz', 'download'], required: true })
	completionType: 'automatic' | 'quiz' | 'download';

	@Prop()
	videoUrl?: string;

	@Prop()
	downloadUrl?: string;

	@Prop()
	content?: string;

	@Prop({ type: [Question] })
	quiz?: Question[];
}

export const SubtopicSchema = SchemaFactory.createForClass(Subtopic);
