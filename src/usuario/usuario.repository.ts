import { IUsuarioRepository } from "./IUsuarioRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/usuario.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UsuarioRepository implements IUsuarioRepository{

    constructor(
        @InjectRepository(User)
        private readonly usuarioRepository: Repository<User>,
    ) {}

    async createUsuario(data: any): Promise<any> {
        const user = this.usuarioRepository.create(data);
        return this.usuarioRepository.save(user);
    }

    async findByEmail(email: string): Promise<any> {
        return this.usuarioRepository.findOne({ where: { email } });
    }

    async findByActivationToken(token: string): Promise<any> {
        return this.usuarioRepository.findOne({ where: { activationToken: token } });
    }

    async findByResetPasswordToken(token: string): Promise<any> {
        return this.usuarioRepository.findOne({ where: { resetPasswordToken: token } });  
    }

    async findOne(id: any): Promise<any> {
        return this.usuarioRepository.findOne(
            {where: { id: id }});
    }

    async saveUsuario(user: any): Promise<any> {
        return this.usuarioRepository.save(user);
    }

}