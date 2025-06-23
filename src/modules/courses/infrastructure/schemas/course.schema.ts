import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Model, Types } from 'mongoose';
import { Unit, UnitSchema } from './unit.schema';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

@Schema({ timestamps: true })
export class Course {
	@Prop({ unique: false, index: true })
	slug: string;

	@Prop({ type: Types.ObjectId, ref: 'Program', required: false })
	programId?: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'User' })
	teacherId: Types.ObjectId;

	@Prop({ type: Types.ObjectId, ref: 'EnrollmentCode', index: true })
	enrollmentCodeId: Types.ObjectId;

	@Prop({ type: [UnitSchema], default: [] })
	units: Unit[];

	@Prop({ required: true, index: true })
	name: string;

	// Sigla de la materia
	@Prop({ required: false })
	subjectCode?: string;

	// Grupo del curso
	@Prop({ required: false })
	group?: number;

	@Prop()
	description?: string;

	@Prop()
	headerImage?: string;

	@Prop({ default: true, index: true })
	isActive: boolean;

	@Prop({ required: false })
	teacherName?: string;

	@Prop({ required: true })
	academicLevel: number;

	@Prop({ required: true })
	academicPeriod: string;

	@Prop({
		type: {
			code: { type: String, required: true },
			quizWeight: { type: Number, required: true },
			taskWeight: { type: Number, required: true },
			finalExamWeight: { type: Number, required: true },
		},
		required: false,
	})
	evaluationCriteria?: {
		code: string;
		quizWeight: number;
		taskWeight: number;
		finalExamWeight: number;
	};

	@Prop({ type: Date, default: Date.now })
	createdAt: Date;

	@Prop({ type: Date, default: Date.now })
	updatedAt: Date;
}

export type CourseDocument = Course & Document;
export const CourseSchema = SchemaFactory.createForClass(Course);
export type CourseModel = Model<CourseDocument>;
CourseSchema.index({ programId: 1, slug: 1 }, { unique: true, sparse: true });
CourseSchema.index({ programId: 1, academicPeriod: 1, teacherId: 1 });
CourseSchema.pre('save', function (next) {
	if (!this.isModified('name')) return next();
	this.slug = generateSlug(this.name);
	next();
});
