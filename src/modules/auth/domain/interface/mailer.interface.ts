export const MAILER_INTERFACE = 'MailerInterface';

export interface MailerInterface {
	sendMail(email: string, code: string): Promise<void>;
}
