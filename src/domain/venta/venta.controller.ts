import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { VentaService } from './venta.service';
import { CreateVentaDto } from './dto/create-venta.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';
import { CreateDetalleVentaDto } from '../detalle_venta/dto/create-detalle_venta.dto';
import { GetUser } from '../../auth/decorators/get-user.decorator';
import { AuthGuard } from '@nestjs/passport';
import { User } from 'src/usuario/entities/usuario.entity';

@Controller('venta')
@UseGuards(AuthGuard('jwt')) 
export class VentaController {
  constructor(private readonly ventaService: VentaService) {}

  @Post()
  create(
    @GetUser() user: User,
    @Body() data: {venta: CreateVentaDto; detalles: CreateDetalleVentaDto[]} ) {
    return this.ventaService.create(data.venta, data.detalles, user.id);
  }

  @Get()
  findAll() {
    return this.ventaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ventaService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVentaDto: UpdateVentaDto) {
    return this.ventaService.update(id, updateVentaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ventaService.remove(id);
  }
}
