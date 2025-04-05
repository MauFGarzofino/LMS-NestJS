import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Model } from "mongoose";

@Schema({ timestamps: true })
export class MajorSchemaClass {
    @Prop({ required: true, unique: true })
    code: string;

    @Prop({ required: true, unique: true })
    name: string;

    @Prop()
    description?: string;

    @Prop({ required: true })
    facultyName: string;

    @Prop()
    image?: string;

    @Prop({ default: true })
    isActive: boolean;

    @Prop({
        type: {
            color: { type: String },
            domain: { type: String },
            adminId: { type: String } // ObjectId como string
        },
        _id: false
    })
    configuration?: {
        color?: string;
        domain?: string;
        adminId?: string;
    };
    @Prop({ type: Date, default: Date.now })
    createdAt: Date;

    @Prop({ type: Date, default: Date.now })
    updatedAt: Date;
}

export type MajorDocument = MajorSchemaClass & Document;
export const MajorSchema = SchemaFactory.createForClass(MajorSchemaClass);
export type MajorModel = Model<MajorDocument>