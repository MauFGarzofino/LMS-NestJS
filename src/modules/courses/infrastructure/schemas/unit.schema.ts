import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Topic, TopicSchema } from './topic.schema';

@Schema()
export class Unit {
	@Prop({ required: true })
	title: string;

	@Prop()
	description?: string;

	@Prop()
	order: number;

	@Prop({ type: [Number], default: [] })
	requirements?: number[];

	@Prop({ type: [TopicSchema], default: [] })
	topics: Topic[];
}

export const UnitSchema = SchemaFactory.createForClass(Unit);
