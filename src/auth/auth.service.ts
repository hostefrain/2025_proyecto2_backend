import { Injectable, BadRequestException, UnauthorizedException, NotFoundException, Inject } from '@nestjs/common';
//import { InjectRepository } from '@nestjs/typeorm';

//import { Repository } from 'typeorm';
//import { User } from '../usuario/entities/usuario.entity';
import { JwtService } from '@nestjs/jwt';
import { EmailService } from '../email/email.service';
import { RegisterDto } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { UsuarioService } from 'src/usuario/usuario.service';



@Injectable()
export class AuthService {

  constructor(
    private userService: UsuarioService,
    private jwtService: JwtService,
    private emailService: EmailService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { name, email, password, confirmPassword } = registerDto;

    // Verificar si el usuario ya existe
    const existingUser = await this.userService.findByEmail(email);
    if (existingUser) {
      throw new BadRequestException('El correo electrónico ya está registrado');
    }

    // Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
      throw new BadRequestException('Las contraseñas no coinciden');
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generar token de activación
    const activationToken = randomBytes(32).toString('hex');

    // Crear usuario
    const user = this.userService.createUsuario({
      name,
      email,
      password: hashedPassword,
      activationToken,
      isActive: false,
    });
    

    // Enviar email de activación
    await this.emailService.sendActivationEmail(email, name, activationToken);

    return {
      message: 'Usuario registrado exitosamente. Por favor, revisa tu correo para activar tu cuenta.',
    };
  }

  async activateAccount(token: string) {
    const user = await this.userService.findByActivationToken(token);

    if (!user) {
      throw new BadRequestException('Token de activación inválido');
    }

    user.isActive = true;
    user.activationToken = null;
    await this.userService.saveUsuario(user);

    return { message: 'Cuenta activada exitosamente' };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Buscar usuario
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Correo no registrado. Por favor registrese.');
    }

    // Verificar si la cuenta está activada
    if (!user.isActive) {
      throw new UnauthorizedException('Por favor, activa tu cuenta primero');
    }

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }

    // Generar token JWT
    const payload = { sub: user.id, email: user.email };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  async forgotPassword(email: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) {
      // Por seguridad, no revelamos si el email existe o no
      return { message: 'Si el correo existe, recibirás un email de recuperación' };
    }

    // Generar token de reseteo
    const resetToken = randomBytes(32).toString('hex');
    const resetExpires = new Date(Date.now() + 3600000); // 1 hora

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = resetExpires;
    await this.userService.saveUsuario(user);

    // Enviar email
    await this.emailService.sendPasswordResetEmail(email, user.name, resetToken);

    return { message: 'Si el correo existe, recibirás un email de recuperación' };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const { token, password, confirmPassword } = resetPasswordDto;

    if (password !== confirmPassword) {
      throw new BadRequestException('Las contraseñas no coinciden');
    }

    const user = await this.userService.findByResetPasswordToken(token);

    if (!user || !user.resetPasswordExpires || user.resetPasswordExpires < new Date()) {
      throw new BadRequestException('Token inválido o expirado');
    }

    // Actualizar contraseña
    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await this.userService.saveUsuario(user);

    return { message: 'Contraseña actualizada exitosamente' };
  }
}