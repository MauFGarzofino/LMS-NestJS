import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { Unit, UnitSchema } from "./unit.schema";

@Schema({ timestamps: true })
export class Course {
    @Prop({ required: true })
    name: string;

    @Prop()
    description?: string;

    @Prop()
    image?: string;

    @Prop({ default: true })
    isActive: boolean;

    @Prop({ required: true })
    enrollmentCode: string;

    // Referencia a Carrera
    @Prop({ type: Types.ObjectId, required: true })
    majorId: Types.ObjectId;

    @Prop()
    majorName?: string; // Útil para listados rápidos sin joins

    // Referencia a Usuario
    @Prop({ type: Types.ObjectId, required: true })
    teacherId: Types.ObjectId;

    @Prop({ type: [UnitSchema], default: [] })
    units: Unit[];
}

export type CourseDocument = Course & Document;
export const CourseSchema = SchemaFactory.createForClass(Course);