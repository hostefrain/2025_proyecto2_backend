import { Inject, Injectable } from '@nestjs/common';
import { CreateMarcaDto } from './dto/create-marca.dto';
import { UpdateMarcaDto } from './dto/update-marca.dto';
import type { IMarcaRepository } from './IMarcaRepository';

@Injectable()
export class MarcaService {

  constructor(
    @Inject('IMarcaRepository')
    private readonly marcaRepository: IMarcaRepository,
  ) {}

  create(createMarcaDto: CreateMarcaDto) {
    return this.marcaRepository.create(createMarcaDto);
  }

  findAll() {
    return this.marcaRepository.findAll();
  }

  findOne(id: string) {
    return this.marcaRepository.findOne(id);
  }

  update(id: string, updateMarcaDto: UpdateMarcaDto) {
    return this.marcaRepository.update(id, updateMarcaDto);
  }

  remove(id: string) {
    return this.marcaRepository.remove(id);
  }
}
