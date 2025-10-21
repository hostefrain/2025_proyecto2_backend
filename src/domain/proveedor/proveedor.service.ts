import { Inject, Injectable } from '@nestjs/common';
import { CreateProveedorDto } from './dto/create-proveedor.dto';
import { UpdateProveedorDto } from './dto/update-proveedor.dto';
import type { IProveedorRepository } from './IProveedorRepository';

@Injectable()
export class ProveedorService {

  constructor(
    @Inject('IProveedorRepository')
    private readonly proveedorRepository: IProveedorRepository,
  ) {}

  create(createProveedorDto: CreateProveedorDto) {
    return this.proveedorRepository.create(createProveedorDto);
  }

  findAll() {
    return this.proveedorRepository.findAll();
  }

  findOne(id: string) {
    return this.proveedorRepository.findOne(id);
  }

  update(id: string, updateProveedorDto: UpdateProveedorDto) {
    return this.proveedorRepository.update(id, updateProveedorDto);
  }

  remove(id: string) {
    return this.proveedorRepository.remove(id);
  }
}
