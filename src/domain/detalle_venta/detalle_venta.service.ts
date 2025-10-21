import { Inject, Injectable, NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { UpdateDetalleVentaDto } from './dto/update-detalle_venta.dto';
import type { IDetalleVentaRepository } from './IDetalle_ventaRepository';
import { ProductoService } from '../producto/producto.service';

@Injectable()
export class DetalleVentaService {
  constructor(
    private productoService: ProductoService,
    @Inject('IDetalleVentaRepository')
    private readonly detalleVentaRepository: IDetalleVentaRepository,
  ) {}
  
  async create(createDetalleVentaDto: any) {
    const { id_producto, cantidad } = createDetalleVentaDto;

    // 1. Validar que el producto exista
    const producto = await this.productoService.findById(id_producto);
    
    if (!producto) {
      throw new NotFoundException('El producto no se encuentra registrado.');
    }

    // 2. Validar que haya stock suficiente
    if (producto.stock < cantidad) {
      throw new BadRequestException(
        `Stock insuficiente. Disponible: ${producto.stock}, solicitado: ${cantidad}`
      );
    }

    try {

      // 3. Crear el detalle de venta
      const detalle_venta = await this.detalleVentaRepository.create(createDetalleVentaDto);

      // 4. Reducir el stock del producto
      const nuevoStock = producto.stock - cantidad;
      await this.productoService.update(id_producto, { stock: nuevoStock });

      return detalle_venta;

    } catch(error) {

      // Log del error para debugging
      console.error('Error al crear detalle de venta:', error);

      // Lanza una excepción apropiada según el tipo de error
      if (error instanceof NotFoundException) {
      throw error;
      }

      throw new InternalServerErrorException(
      'Error al procesar la venta. Por favor, intente nuevamente.'
      );
    }    
  }

  async findAll() {
    return this.detalleVentaRepository.findAll();
  }

  async findOne(id: string) {
    return this.detalleVentaRepository.findOne(id);
  }

  async update(id: string, updateDetalleVentaDto: UpdateDetalleVentaDto) {
    return this.detalleVentaRepository.update(id, updateDetalleVentaDto);
  }

  async remove(id: string){
    return this.detalleVentaRepository.remove(id);
  }
}