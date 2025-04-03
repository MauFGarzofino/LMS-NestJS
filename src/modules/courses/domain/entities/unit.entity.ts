import { Topic } from "./topic.entity";

export class Unit {
    _id?: string;
    title: string;
    description?: string;
    order: number;
    topics: Topic[];
}