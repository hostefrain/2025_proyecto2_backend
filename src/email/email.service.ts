import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('EMAIL_HOST'),
      port: this.configService.get<number>('EMAIL_PORT'),
      secure: false,
      auth: {
        user: this.configService.get<string>('EMAIL_USER'),
        pass: this.configService.get<string>('EMAIL_PASSWORD'),
      },
    });
  }

  async sendActivationEmail(email: string, name: string, token: string) {
    const frontendUrl = this.configService.get<string>('FRONTEND_URL');
    const activationUrl = `${frontendUrl}/auth/activate/${token}`;
    const emailFrom = this.configService.get<string>('EMAIL_FROM');
    
    await this.transporter.sendMail({
      from: emailFrom,
      to: email,
      subject: 'Activa tu cuenta',
      html: `
        <h1>¡Bienvenido ${name}!</h1>
        <p>Por favor, activa tu cuenta haciendo clic en el siguiente enlace:</p>
        <a href="${activationUrl}">${activationUrl}</a>
        <p>Este enlace expirará en 24 horas.</p>
      `,
    });
  }

  async sendPasswordResetEmail(email: string, name: string, token: string) {
    const frontendUrl = this.configService.get<string>('FRONTEND_URL');
    const resetUrl = `${frontendUrl}/auth/reset-password/${token}`;
    const emailFrom = this.configService.get<string>('EMAIL_FROM');
    
    await this.transporter.sendMail({
      from: emailFrom,
      to: email,
      subject: 'Recuperación de contraseña',
      html: `
        <h1>Hola ${name}</h1>
        <p>Has solicitado restablecer tu contraseña. Haz clic en el siguiente enlace:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <p>Este enlace expirará en 1 hora.</p>
        <p>Si no solicitaste esto, ignora este correo.</p>
      `,
    });
  }
}