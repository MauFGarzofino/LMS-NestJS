import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ _id: false })
export class TopicProgress {
	@Prop({ required: true })
	topicId: string;

	@Prop({ default: false })
	completed: boolean;

	@Prop()
	score?: number;

	@Prop()
	completedAt?: Date;
}

export const TopicProgressSchema = SchemaFactory.createForClass(TopicProgress);
