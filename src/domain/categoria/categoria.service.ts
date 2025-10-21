import { Inject, Injectable } from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import type { ICategoriaRepository } from './ICategoriaRepository';

@Injectable()
export class CategoriaService {

  constructor(
    @Inject('ICategoriaRepository')
    private readonly categoriaRepository: ICategoriaRepository,
  ) {}
  create(createCategoriaDto: CreateCategoriaDto) {
    return this.categoriaRepository.create(createCategoriaDto);
  }

  findAll() {
    return this.categoriaRepository.findAll();
  }

  findOne(id: string) {
    return this.categoriaRepository.findOne(id);
  }

  update(id: string, updateCategoriaDto: UpdateCategoriaDto) {
    return this.categoriaRepository.update(id, updateCategoriaDto);
  }

  remove(id: string) {
    return this.categoriaRepository.remove(id);
  }
}
