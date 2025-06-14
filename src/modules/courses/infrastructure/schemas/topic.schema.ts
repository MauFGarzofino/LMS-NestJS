import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Subtopic, SubtopicSchema } from './subtopic.schema';

@Schema()
export class Topic {
	@Prop({ required: true })
	title: string;

	@Prop({ required: false })
	slug: string;

	@Prop()
	description?: string;

	@Prop()
	order: number;

	@Prop({ default: false })
	completed: boolean;

	@Prop({ type: [SubtopicSchema], default: [] })
	subtopics: Subtopic[];
}

export const TopicSchema = SchemaFactory.createForClass(Topic);
