import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({ _id: false })
export class Topic {
    @Prop({ required: true })
    _id: string;

    @Prop({ required: true })
    title: string;

    @Prop({ enum: ['texto', 'video', 'quiz'], required: true })
    type: 'texto' | 'video' | 'quiz';

    @Prop()
    content?: string;

    @Prop()
    videoUrl?: string;

    @Prop()
    order: number;
}

export const TopicSchema = SchemaFactory.createForClass(Topic);