import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Model, ObjectId } from 'mongoose';

export enum UserRole {
	ADMINISTRADOR = 'admin',
	DOCENTE = 'teacher',
	ESTUDIANTE = 'student',
	INVITADO = 'guest',
}

@Schema({ timestamps: true, toJSON: { virtuals: true } })
export class User extends Document {
	@Prop({ required: true })
	firstName: string;

	@Prop({ required: true })
	lastName: string;

	@Prop({ required: true, unique: true, index: true })
	email: string;

	@Prop()
	phone?: string;

	@Prop()
	city?: string;

	@Prop()
	country?: string;

	@Prop()
	photoUrl?: string;

	@Prop({ required: true, match: /^\d{4}-\d{2}-\d{2}$/ })
	birthDate: string;

	@Prop({ required: true, unique: true, index: true })
	ci: string;

	@Prop({ required: false, unique: true, index: true })
	cu?: string;

	@Prop({ required: true })
	password: string;

	@Prop({ type: [String], enum: UserRole, default: [UserRole.ESTUDIANTE] })
	roles: string[];

	@Prop({ default: true })
	isActive: boolean;

	@Prop({ default: Date.now })
	createdAt: Date;

	@Prop({ default: Date.now })
	updatedAt: Date;

	@Prop({ default: null })
	deletedAt: Date;

	get fullName(): string {
		return `${this.firstName} ${this.lastName}`;
	}
}

export type UserDocument = HydratedDocument<User> & { _id: ObjectId };
export const UserSchema = SchemaFactory.createForClass(User);
export type UserModel = Model<UserDocument>;

// virtual para `fullName`
UserSchema.virtual('fullName').get(function (this: UserDocument) {
	return `${this.firstName} ${this.lastName}`;
});
