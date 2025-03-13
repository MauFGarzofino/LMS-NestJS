import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Model, Document, HydratedDocument, ObjectId, Types } from "mongoose";

@Schema({ timestamps: true })
export class Faculty extends Document {
    @Prop({ required: true, unique: true })
    name: string;

    @Prop()
    description?: string;

    @Prop({ default: true,  index: true })
    isActive?: boolean;

    @Prop({ type: [{ type: Types.ObjectId, ref: "Major" }], default: [] }) // 
    
    majors: Types.ObjectId[];
}

export type FacultyDocument = HydratedDocument<Faculty> & { _id: ObjectId };
export const FacultySchema = SchemaFactory.createForClass(Faculty);
export type FacultyModel = Model<FacultyDocument>;

FacultySchema.index({ majors: 1 });