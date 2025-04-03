export class Topic {
    _id?: string;
    title: string;
    type: 'texto' | 'video' | 'quiz';
    content?: string;
    videoUrl?: string;
    order: number;
}
