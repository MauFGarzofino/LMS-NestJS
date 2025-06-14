import { Types } from 'mongoose';
import { CompletionType, SubtopicType } from '../enums/subtopic-type.enum';

export class Subtopic {
	_id?: string | Types.ObjectId;
	title: string;
	slug: string;
	order: number;
	type: SubtopicType;
	completionType: CompletionType;
	content?: string;
	videoUrl?: string;
	downloadUrl?: string;
	quizId?: string;
	completed: boolean;

	constructor(partial: Partial<Subtopic>) {
		if (partial._id) this._id = partial._id;
		this.title = partial.title ?? '';
		this.slug = partial.slug ?? '';
		this.order = partial.order ?? 0;

		this.type = partial.type ?? SubtopicType.TEXTO;
		this.completionType = partial.completionType ?? CompletionType.AUTOMATIC;
		this.completed = partial.completed ?? false;

		if (partial.content && partial.content.trim() !== '') {
			this.content = partial.content;
		}

		if (partial.videoUrl && partial.videoUrl.trim() !== '') {
			this.videoUrl = partial.videoUrl;
		}

		if (partial.downloadUrl && partial.downloadUrl.trim() !== '') {
			this.downloadUrl = partial.downloadUrl;
		}

		if (partial.quizId) {
			this.quizId = partial.quizId;
		}
	}
}
