import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Model, ObjectId, Types } from 'mongoose';

export enum UserRole {
	ADMINISTRADOR = 'admin',
	DOCENTE = 'teacher',
	ESTUDIANTE = 'student',
	INVITADO = 'guest',
	ESPECIALISTA = 'specialist',
}

// Agregacion 
export enum Gender {
	MASCULINO = 'male',
	FEMENINO = 'female',
	OTRO = 'other',
}

export enum AcademicDegree {
	BACHILLER = 'Highschool',
	TECNICO = 'Technician',
	LICENCIATURA = 'Bachelor',
	MAESTRIA = 'Master',
	DOCTORADO = 'Doctorate',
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
	city?: string;//--> Se refuere a ciudad de nacimiento 

	@Prop()
	country?: string;// --> Nacionalidad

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

	  // New fields in English
	@Prop({ type: String, enum: Gender })
	gender: Gender;

	
	@Prop()
	profession?: string;

	@Prop()
	professional: boolean;

	@Prop()
	specialty?: string;

	@Prop({ type: String, enum: AcademicDegree })
	academicDegree?: AcademicDegree;

	@Prop({ type: [String] })
	otherDegrees?: string[];

	@Prop()
	highSchool?: string;

	@Prop({ type: Date })
	degreeDate?: Date;

	@Prop()
	highSchoolDiplomaUrl?: string;

	@Prop({ type: Number })
	semester?: number; // Posible cambio, esta determinado en las ventanas semestre

	@Prop({ type: [Types.ObjectId], ref: 'Program', required: false })
	programId?: Types.ObjectId[];// -> No se tien eseguro este elemento

	@Prop()
	defaultPassword: boolean;// --> Indicara si se encuetra con el paswoord por defecto

	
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