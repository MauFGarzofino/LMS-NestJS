import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ResetPasswordRepository } from '../../domain/interface/reset-password-repository.interface';
import { ResetPasswordCode } from 'src/modules/auth/domain/entities/reset-password-code.entity';
import { ResetPasswordCodeDocument } from '../schemas/reset-password-code.schema';

@Injectable()
export class MongoResetPasswordRepository implements ResetPasswordRepository {
	constructor(
		@InjectModel('ResetPasswordCode')
		private readonly resetCodeModel: Model<ResetPasswordCodeDocument>,
	) {}

	async saveCode(code: ResetPasswordCode): Promise<void> {
		await this.resetCodeModel.findOneAndUpdate(
			{ email: code.email },
			{
				$set: {
					code: code.code,
					expiresAt: code.expiresAt,
					used: code.used ?? false,
				},
			},
			{ upsert: true },
		);
	}

	async findByEmail(email: string): Promise<ResetPasswordCode | null> {
		const record = await this.resetCodeModel.findOne({ email }).lean();
		if (!record) return null;

		return new ResetPasswordCode({
			email: record.email,
			code: record.code,
			createdAt: record.createdAt,
			expiresAt: record.expiresAt,
			used: record.used,
		});
	}

	async deleteCode(email: string): Promise<void> {
		await this.resetCodeModel.deleteOne({ email });
	}
}
