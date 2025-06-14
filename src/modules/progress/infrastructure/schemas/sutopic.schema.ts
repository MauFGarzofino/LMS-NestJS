import { Prop, Schema } from '@nestjs/mongoose';
import { CompletionType, SubtopicType } from 'src/modules/courses/domain/enums/subtopic-type.enum';

@Schema({})
export class SubTopicProgress {
	@Prop()
	slug: string;

	@Prop({ requerid: true })
	topicId: string;

	@Prop()
	completed: boolean;

	@Prop()
	type: SubtopicType

	@Prop()
	completionType: CompletionType;;
}
