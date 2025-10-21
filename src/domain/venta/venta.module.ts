import { Module } from '@nestjs/common';
import { VentaService } from './venta.service';
import { VentaController } from './venta.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venta } from './entities/venta.entity';
import { VentaRepository } from './venta.repository';
import { DetalleVentaModule } from '../detalle_venta/detalle_venta.module';
import { UsuarioModule } from 'src/usuario/usuario.module';
import { ClienteModule } from '../cliente/cliente.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([Venta]),
    DetalleVentaModule,
    UsuarioModule,
    ClienteModule,
  ],
  controllers: [VentaController],
  providers: [
    VentaService,
  {    provide: 'IVentaRepository',
    useClass: VentaRepository,
  },
],
  exports: [TypeOrmModule, VentaService],
})
export class VentaModule {}
