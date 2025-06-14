import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema()
export class Subtopic {
	@Prop({ required: false })
	slug: string;

	@Prop({ required: true })
	title: string;

	@Prop()
	order: number;

	@Prop({ enum: ['texto', 'video', 'quiz', 'download'], required: true })
	type: 'texto' | 'video' | 'quiz' | 'download';

	@Prop({ enum: ['automatic', 'quiz', 'download'], required: true })
	completionType: 'automatic' | 'quiz' | 'download';

	@Prop()
	videoUrl?: string;

	@Prop()
	downloadUrl?: string;

	@Prop()
	content?: string;

	@Prop({ type: Types.ObjectId, ref: 'Quiz' })
	quizId?: Types.ObjectId;

	@Prop({ default: false })
	completed: boolean;
}

export const SubtopicSchema = SchemaFactory.createForClass(Subtopic);
