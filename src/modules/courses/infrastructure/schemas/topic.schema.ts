import { Prop, SchemaFactory, Schema } from "@nestjs/mongoose";
import { Types, Document, Model } from "mongoose";

@Schema({ timestamps: true })
export class Topic extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ type: Types.ObjectId, ref: "Unit", required: true })
    unitId: Types.ObjectId;

    @Prop({ required: true })
    order: number;

    @Prop({ type: [Types.ObjectId], ref: "Topic", default: [] })
    requirements: Types.ObjectId[];

    @Prop({ type: String, enum: ["automatic", "quiz", "download"], required: true })
    completionType: string;
}

export type TopicDocument = Topic & Document;
export const TopicSchema = SchemaFactory.createForClass(Topic);
export type TopicModel = Model<TopicDocument>;