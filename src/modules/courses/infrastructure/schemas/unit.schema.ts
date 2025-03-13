import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types, Model, Document } from "mongoose";

@Schema({ timestamps: true })
export class Unit extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ type: Types.ObjectId, ref: "Course", required: true })
    courseId: Types.ObjectId;

    @Prop({ required: true })
    order: number;
}

export type UnitDocument = Unit & Document;
export const UnitSchema = SchemaFactory.createForClass(Unit);
export type UnitModel = Model<UnitDocument>;