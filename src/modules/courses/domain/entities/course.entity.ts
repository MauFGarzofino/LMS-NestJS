import { Unit } from './unit.entity';

export class Course {
    _id?: string;
    name: string;
    description?: string;
    image?: string;
    isActive: boolean;
    enrollmentCode: string;

    majorId: string;
    majorName?: string;
    teacherId: string;

    units: Unit[];

    createdAt?: Date;
    updatedAt?: Date;
}
