import { Inject, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateVentaDto } from './dto/create-venta.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';
import type { IVentaRepository } from './IVentaRepository';
import { CreateDetalleVentaDto } from '../detalle_venta/dto/create-detalle_venta.dto';
import { DetalleVentaService } from '../detalle_venta/detalle_venta.service';
import { UsuarioService } from 'src/usuario/usuario.service';
import { ClienteService } from '../cliente/cliente.service';

@Injectable()
export class VentaService {

  constructor(
    private clienteService: ClienteService,
    private usuarioService: UsuarioService,
    private detalleVentaService: DetalleVentaService,
    @Inject('IVentaRepository')
    private readonly ventaRepository: IVentaRepository,
  ) {}


  async create(createVentaDto: CreateVentaDto, detalles: CreateDetalleVentaDto[], id_usuario: string) {
    const {id_cliente} = createVentaDto;

    //Verifico que el usuario exista
    console.log('🔍 Buscando usuario con ID:', id_usuario);
    const usuarioEncontrado = await this.usuarioService.findOne(id_usuario);

    if (!usuarioEncontrado) {
    throw new NotFoundException(`Usuario con ID ${id_usuario} no encontrado`);
  }

    //Verifico que el cliente exista

    const clienteEncontrado = await this.clienteService.findOne(id_cliente);

    if (!clienteEncontrado) {
      throw new NotFoundException(`Cliente con ID ${id_cliente} no encontrado`)

    }

    try {

      const ventaDatos = {
        ...createVentaDto,
        id_usuario
      };

      const venta = await this.ventaRepository.create(ventaDatos) //guardo venta

      for (const det of detalles) {
        det.id_venta = venta.id_venta;
        await this.detalleVentaService.create(det); //guardo detalles
      }

      return venta;
    } catch (error) {

      console.error('Error al crear venta:', error);

      if (error instanceof NotFoundException) {
      throw error;
      }

      throw new InternalServerErrorException(
      'Error al procesar la venta. Por favor, intente nuevamente.'
      );
    }
  }

  async findAll() {
    return this.ventaRepository.findAll();
  }

  async findOne(id: string) {
    return this.ventaRepository.findOne(id.toString());
  }

  async update(id: string, updateVentaDto: UpdateVentaDto) {
    return this.ventaRepository.update(id, updateVentaDto);
  }

  async remove(id: string) {
    return this.ventaRepository.remove(id);
  }
}
