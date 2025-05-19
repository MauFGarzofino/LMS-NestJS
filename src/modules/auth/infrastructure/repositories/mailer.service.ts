import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { MailerInterface } from '../../domain/interface/mailer.interface';

@Injectable()
export class NodemailerService implements MailerInterface {
	constructor(private readonly configService: ConfigService) {}

	private createTransporter() {
		return nodemailer.createTransport({
			host: this.configService.getOrThrow('MAIL_HOST'),
			port: this.configService.getOrThrow('MAIL_PORT'),
			secure: false,
			auth: {
				user: this.configService.getOrThrow('MAIL_USER'),
				pass: this.configService.getOrThrow('MAIL_PASSWORD'),
			},
		});
	}

	async sendMail(email: string, code: string): Promise<void> {
		const transporter = this.createTransporter();

		const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #2c3e50;">Restablecimiento de contraseña</h1>
            <p style="font-size: 16px; color: #34495e;">Hola,</p>
            <p style="font-size: 16px; color: #34495e;">Tu código de verificación es:</p>
            <div style="background: #f8f9fa; padding: 20px; text-align: center; margin: 20px 0; border-radius: 5px;">
                <h2 style="margin: 0; color: #2980b9; letter-spacing: 3px;">${code}</h2>
            </div>
            <p style="font-size: 14px; color: #7f8c8d;">Este código expirará en 10 minutos.</p>
        </div>
    `;

		const options: nodemailer.SendMailOptions = {
			from: this.configService.get<string>('MAIL_USER'),
			to: email,
			subject: 'Código para restablecer contraseña',
			html: htmlContent,
		};

		try {
			await transporter.sendMail(options);
		} catch (error) {
			console.error('Error al enviar el email:', error);
			throw new Error('No se pudo enviar el correo de recuperación');
		}
	}
}
