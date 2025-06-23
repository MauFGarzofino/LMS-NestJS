import { Prop, Schema } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class TaskSubmission {
	@Prop({ type: Types.ObjectId, ref: 'Task', required: true })
	taskId: Types.ObjectId;

	@Prop()
	taskSlug?: string;

	@Prop({ type: Types.ObjectId, ref: 'User', required: true })
	studentId: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'Course', required: true })
	courseId: Types.ObjectId;

	@Prop()
	courseSlug?: string;

	@Prop({ type: Types.ObjectId, ref: 'FileResource', required: true })
	file: Types.ObjectId;

	@Prop()
	comment?: string;

	@Prop()
	score?: number;

	@Prop()
	gradedAt?: Date;

	@Prop({ type: Types.ObjectId, ref: 'User' })
	gradedBy?: Types.ObjectId;
}
