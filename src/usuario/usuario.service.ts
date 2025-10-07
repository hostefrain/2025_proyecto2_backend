import { Inject, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import type { IUsuarioRepository } from './IUsuarioRepository';
import { User } from './entities/usuario.entity';
//import { User } from './entities/usuario.entity';

@Injectable()
export class UsuarioService {

  constructor(
    @Inject('IUsuarioRepository')
    private readonly usuarioRepository: IUsuarioRepository,
  ) {}

  async findByEmail(email: string) {
    return this.usuarioRepository.findByEmail(email);
  }

  async findOne(options: any) {
    return this.usuarioRepository.findOne(options);
  }

  async findByActivationToken(token: string) {
    return this.usuarioRepository.findByActivationToken(token);
  }

  async findByResetPasswordToken(token: string) {
    return this.usuarioRepository.findByResetPasswordToken(token);
  }

  async createUsuario(data: CreateUsuarioDto) {
    return this.usuarioRepository.createUsuario(data);
  }

  async saveUsuario(user: any) {
    return this.usuarioRepository.saveUsuario(user);
  }

}
