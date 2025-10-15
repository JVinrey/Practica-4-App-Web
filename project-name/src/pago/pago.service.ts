import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './entities/pago.entity';
import { CreatePagoDto } from './dto/create-pago.dto';
import { UpdatePagoDto } from './dto/update-pago.dto';
import { Reserva } from 'src/reserva/entities/reserva.entity';

@Injectable()
export class PagoService {
  constructor(
    @InjectRepository(Pago)
    private pagoRepositorio: Repository<Pago>,
    @InjectRepository(Reserva)
    private reservaRepositorio: Repository<Reserva>
  ) {}

  async create(createPagoDto: CreatePagoDto) {
    const reserva = await this.reservaRepositorio.findOneBy({ id: createPagoDto.reserva });
    if (!reserva) {
      throw new NotFoundException('Reserva no encontrada');
    }
    const pago = this.pagoRepositorio.create({
      ...createPagoDto,
      fecha_pago: new Date(createPagoDto.fecha_pago),
      reserva: reserva
    });
    return await this.pagoRepositorio.save(pago);
  }

  async findAll() {
    return await this.pagoRepositorio.find({ relations: ['reserva'] });
  }

  async findOne(id: string) {
    const pago = await this.pagoRepositorio.findOne({ where: { id }, relations: ['reserva'] });
    if (!pago) {
      throw new NotFoundException('Pago no encontrado');
    }
    return pago;
  }

    async update(id: string, updatePagoDto: UpdatePagoDto) {
    const pago = await this.pagoRepositorio.findOne({ where: { id }, relations: ['reserva'] });
    if (!pago) {
      throw new NotFoundException('Pago no encontrado');
    }

    // Si se quiere actualizar la reserva
    if (updatePagoDto.reserva) {
      const reserva = await this.reservaRepositorio.findOneBy({ id: updatePagoDto.reserva });
      if (!reserva) {
        throw new NotFoundException('Reserva no encontrada');
      }
      pago.reserva = reserva;
    }

    // Actualiza los demás campos
    if (updatePagoDto.metodo_pago !== undefined) pago.metodo_pago = updatePagoDto.metodo_pago;
    if (updatePagoDto.monto !== undefined) pago.monto = updatePagoDto.monto;
    if (updatePagoDto.estado !== undefined) pago.estado = updatePagoDto.estado;
    if (updatePagoDto.referencia !== undefined) pago.referencia = updatePagoDto.referencia;
    if (updatePagoDto.fecha_pago !== undefined) pago.fecha_pago = new Date(updatePagoDto.fecha_pago);

    await this.pagoRepositorio.save(pago);
    return await this.pagoRepositorio.findOne({ where: { id }, relations: ['reserva'] });
  }

  async remove(id: string) {
    const pago = await this.findOne(id);
    await this.pagoRepositorio.remove(pago as Pago);
    return { message: 'El pago fue eliminado' };
  }
}