// import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
// import { Model, Types, Document, HydratedDocument, ObjectId } from "mongoose";

// @Schema({ timestamps: true })
// export class Major extends Document {
//     @Prop({ required: true, unique: true })
//     name: string;

//     @Prop({ type: Types.ObjectId, ref: "Faculty", required: true })
//     facultyId: Types.ObjectId;

//     @Prop()
//     description?: string;

//     @Prop()
//     image?: string;

//     @Prop({ type: [{ type: Types.ObjectId, ref: "Course" }], default: [] })
//     courses: Types.ObjectId[];

//     @Prop({ default: true })
//     isActive: boolean;
// }

// export type MajorDocument = HydratedDocument<Major> & { _id: ObjectId };
// export const MajorSchema = SchemaFactory.createForClass(Major);
// export type MajorModel = Model<MajorDocument>;