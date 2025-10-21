import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductoController } from './producto.controller';
import { ProductoService } from './producto.service';
import { ProductoRepository } from './producto.repository';
import { Producto } from './entities/producto.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Producto])
    ],
    controllers: [ProductoController],
    providers: [
        ProductoService,
        ProductoRepository,
        {
            provide: 'IProductoRepository',
            useClass: ProductoRepository
        }
    ],
    exports: [TypeOrmModule, ProductoService],
})
export class ProductoModule {}
