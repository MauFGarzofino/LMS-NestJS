import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema()
export class Topic {
	@Prop({ required: true })
	title: string;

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

	@Prop()
	order: number;

	@Prop({ default: false })
	completed: boolean;
}

export const TopicSchema = SchemaFactory.createForClass(Topic);
