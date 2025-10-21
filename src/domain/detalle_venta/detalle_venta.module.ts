import { Module } from '@nestjs/common';
import { DetalleVentaService } from './detalle_venta.service';
import { DetalleVentaController } from './detalle_venta.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DetalleVenta } from './entities/detalle_venta.entity';
import { DetalleVentaRepository } from './detalle_venta.repository';
import { ProductoModule } from '../producto/producto.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([DetalleVenta]),
    ProductoModule,
],
  controllers: [DetalleVentaController],
  providers: [
    DetalleVentaService,
  {
    provide: 'IDetalleVentaRepository',
    useClass: DetalleVentaRepository,
  }],
  exports: [TypeOrmModule, DetalleVentaService],
})
export class DetalleVentaModule {}
