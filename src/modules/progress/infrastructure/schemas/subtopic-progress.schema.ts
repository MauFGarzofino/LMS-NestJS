import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ _id: false })
export class SubtopicProgress {
	@Prop({ required: true })
	subtopicId: string;

	@Prop({})
	subtopicSlug: string;

	@Prop({ default: false })
	completed: boolean;

	@Prop({ default: false })
	unlocked: boolean;

	@Prop()
	completedAt?: Date;
}

export const SubtopicProgressSchema = SchemaFactory.createForClass(SubtopicProgress);
