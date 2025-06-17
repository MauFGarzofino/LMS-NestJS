import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { SubtopicProgress, SubtopicProgressSchema } from './subtopic-progress.schema';

@Schema({ _id: false })
export class TopicProgress {
	@Prop({ required: true })
	topicId: string;

	@Prop({})
	topicSlug: string;

	@Prop({ default: false })
	completed: boolean;

	@Prop({ default: 0 })
	progress: number;

	@Prop({ default: false })
	unlocked: boolean;

	@Prop({ type: [SubtopicProgressSchema], default: [] })
	subtopics: SubtopicProgress[];
}

export const TopicProgressSchema = SchemaFactory.createForClass(TopicProgress);
