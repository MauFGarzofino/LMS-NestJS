import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Model, Document, HydratedDocument, ObjectId } from "mongoose";

@Schema()
export class Major {
    @Prop({ required: true })
    name: string;

    @Prop()
    description?: string;

    @Prop()
    image?: string;

    @Prop({ type: [String], default: [] })
    courses: string[];

    @Prop({ default: true })
    isActive?: boolean;
}

@Schema({ timestamps: true })
export class Faculty extends Document {
    @Prop({ required: true, unique: true })
    name: string;

    @Prop()
    description?: string;

    @Prop({ type: [Major], default: [] }) // ✅ Embebemos `majors` dentro de `faculty`
    majors: Major[];

    @Prop({ default: true, index: true })
    isActive?: boolean;
}

export type FacultyDocument = HydratedDocument<Faculty> & { _id: ObjectId };
export const FacultySchema = SchemaFactory.createForClass(Faculty);
export type FacultyModel = Model<FacultyDocument>;
