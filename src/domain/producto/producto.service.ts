import { Inject, Injectable } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import type { IProductoRepository } from './IProductoRepository';

@Injectable()
export class ProductoService {
  constructor(
    @Inject('IProductoRepository')
    private readonly productoRepository: IProductoRepository,
  ) {}

  async create(createProductoDto: CreateProductoDto) {
    return this.productoRepository.create(createProductoDto);
  }

  async findAll() {
    return this.productoRepository.findAll();
  }

  async findOne(id: string): Promise<any> {
    return this.productoRepository.findOne(id);
  }

  async findById(id: string) {
    return this.productoRepository.findOne(id);
  }

  async update(id: string, updateProductoDto: UpdateProductoDto) {
    // Simplemente pasar los datos al repository
    return this.productoRepository.update(id, updateProductoDto);
  }

  async remove(id: string) {
    return this.productoRepository.remove(id);
  }
}