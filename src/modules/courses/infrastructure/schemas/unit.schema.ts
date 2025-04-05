import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Topic, TopicSchema } from "./topic.schema";

@Schema({ _id: false })
export class Unit {
    @Prop({ required: true })
    _id: string;

    @Prop({ required: true })
    title: string;

    @Prop()
    description?: string;

    @Prop()
    order: number;

    @Prop({ type: [TopicSchema], default: [] })
    topics: Topic[];
}

export const UnitSchema = SchemaFactory.createForClass(Unit);