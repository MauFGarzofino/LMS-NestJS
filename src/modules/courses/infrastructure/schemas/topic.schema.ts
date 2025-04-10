import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Topic {
	@Prop({ required: true })
	title: string;

	@Prop({ enum: ['texto', 'video', 'quiz'], required: true })
	type: 'texto' | 'video' | 'quiz';

	@Prop()
	content?: string;

	@Prop()
	videoUrl?: string;

	@Prop()
	order: number;

	@Prop({ type: [Number], default: [] })
	requirements?: number[];
}

export const TopicSchema = SchemaFactory.createForClass(Topic);
