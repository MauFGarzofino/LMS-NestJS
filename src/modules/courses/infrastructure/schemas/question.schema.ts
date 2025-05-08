import { Prop, SchemaFactory, Schema } from '@nestjs/mongoose';

@Schema()
export class QuestionOption {
	@Prop({ required: true })
	text: string;

	@Prop({ required: true })
	isCorrect: boolean;
}

export const QuestionOptionSchema =
	SchemaFactory.createForClass(QuestionOption);

@Schema()
export class Question {
	@Prop({ required: true })
	questionText: string;

	@Prop({ type: [QuestionOptionSchema], required: true })
	options: QuestionOption[];
}

export const QuestionSchema = SchemaFactory.createForClass(Question);
