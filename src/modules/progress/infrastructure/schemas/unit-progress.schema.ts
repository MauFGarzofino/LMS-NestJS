import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { TopicProgress, TopicProgressSchema } from './topic-progress.schema';

@Schema({ _id: false })
export class UnitProgress {
	@Prop({ required: true })
	unitId: string;

	@Prop({})
	unitSlug: string;

	@Prop({ default: false })
	completed: boolean;

	@Prop({ default: false })
	unlocked: boolean;

	@Prop({ type: [TopicProgressSchema], default: [] })
	topics: TopicProgress[];
}

export const UnitProgressSchema = SchemaFactory.createForClass(UnitProgress);
