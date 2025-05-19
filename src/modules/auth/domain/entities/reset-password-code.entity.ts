export class ResetPasswordCode {
	email: string;
	code: string;
	createdAt: Date;
	expiresAt: Date;
	used: boolean;

	constructor(partial: Partial<ResetPasswordCode>) {
		Object.assign(this, partial);
	}

	isExpired(): boolean {
		return new Date() > this.expiresAt;
	}

	isUsed(): boolean {
		return this.used;
	}

	markAsUsed(): void {
		this.used = true;
	}
}
