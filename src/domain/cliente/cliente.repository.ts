import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { Repository } from "typeorm";
import { Cliente } from "./entities/cliente.entity";
import { IClienteRepository } from "./IClienteRepository";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class ClienteRepository implements IClienteRepository {

    constructor(
        @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
    ) {}

    async create(data: any): Promise<any> {
        try {
        const cliente = this.clienteRepository.create(data);
        return this.clienteRepository.save(cliente);
        } catch (error) {
            throw new InternalServerErrorException(`Error al crear cliente: ${error.message}`);
        }
    }

    async findAll(): Promise<any[]> {
        try {
        return this.clienteRepository.find();
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener clientes: ${error.message}`);
        }
    }

    async findOne(id: string): Promise<any> {
        try {
        return this.clienteRepository.findOne( { where: { id } } );
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener cliente: ${error.message}`);
        }
    }

    async update(id: string, data: any): Promise<any> {
        try {
        await this.clienteRepository.update(id, data);
        return this.clienteRepository.findOne({ where: { id } });
        } catch (error) {
            throw new InternalServerErrorException(`Error al actualizar cliente: ${error.message}`);
        }
    }

    async remove(id: string): Promise<void> {
        try {
        await this.clienteRepository.delete(id);
        } catch (error) {
            throw new InternalServerErrorException(`Error al eliminar cliente: ${error.message}`);
        }
    }


}