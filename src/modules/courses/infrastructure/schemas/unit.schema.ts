import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Topic, TopicSchema } from './topic.schema';

@Schema()
export class Unit {
	@Prop()
	slug: string;

	@Prop({ required: true })
	title: string;

	@Prop()
	description?: string;

	@Prop()
	order: number;

	@Prop({ default: false })
	completed: boolean;

	@Prop({ type: [TopicSchema], default: [] })
	topics: Topic[];
}

export const UnitSchema = SchemaFactory.createForClass(Unit);
