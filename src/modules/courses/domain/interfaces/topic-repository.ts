import { Topic } from "../entities/topic.entity";

export const TOPICS_REPOSITORY = "TopicsRepository";

export interface TopicRepository {
    findAllByUnit(unitId: string): Promise<Topic[]>;
    findOne(id: string): Promise<Topic>;
    createTopic(topic: Partial<Topic>): Promise<Topic>;
    updateTopic(id: string, topic: Partial<Topic>): Promise<Topic>;
    deleteTopic(id: string): Promise<Topic>;
}
