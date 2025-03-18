import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Model, Types, Document } from "mongoose";

@Schema({ timestamps: true })
export class Course extends Document {
    @Prop({ required: true, unique: true })
    name: string;

    @Prop({ type: Types.ObjectId, ref: "Major", required: true })
    majorId: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: "User", required: true })
    teacherId: Types.ObjectId;

    @Prop()
    image?: string;

    @Prop({ required: true })
    enrollmentCode: string;

    @Prop({ default: true })
    isActive: boolean;
}

export type CourseDocument = Course & Document;
export const CourseSchema = SchemaFactory.createForClass(Course);
export type CourseModel = Model<CourseDocument>;