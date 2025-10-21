import { Inject, Injectable } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import type { IClienteRepository } from './IClienteRepository';

@Injectable()
export class ClienteService {

  constructor(
    @Inject('IClienteRepository')
    private readonly clienteRepository: IClienteRepository,
  ) {}
  
  create(createClienteDto: CreateClienteDto) {
    return this.clienteRepository.create(createClienteDto);
  }

  findAll() {
    return this.clienteRepository.findAll();
  }

  findOne(id: string) {
    return this.clienteRepository.findOne(id);
  }

  update(id: string, updateClienteDto: UpdateClienteDto) {
    return this.clienteRepository.update(id, updateClienteDto);
  }

  remove(id: string) {
    return this.clienteRepository.remove(id);
  }
}
