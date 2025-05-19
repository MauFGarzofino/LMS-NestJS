import { ResetPasswordCode } from '../entities/reset-password-code.entity';

export const RESET_PASSWORD_REPOSITORY = 'ResetPasswordRepository';

export interface ResetPasswordRepository {
	saveCode(code: ResetPasswordCode): Promise<void>;
	findByEmail(email: string): Promise<ResetPasswordCode | null>;
	deleteCode(email: string): Promise<void>;
}
