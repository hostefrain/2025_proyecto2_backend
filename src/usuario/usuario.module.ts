import { Module } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UsuarioController } from './usuario.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/usuario.entity';
import { UsuarioRepository } from './usuario.repository';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsuarioController],
  providers: [
    UsuarioService,
  {
    provide: 'IUsuarioRepository',
    useClass: UsuarioRepository,
  }
],
exports: [TypeOrmModule, UsuarioService],
})
export class UsuarioModule {}
