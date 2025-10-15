import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReservaServicio } from './entities/reserva-servicio.entity';
import { CreateReservaServicioDto } from './dto/create-reserva-servicio.dto';
import { UpdateReservaServicioDto } from './dto/update-reserva-servicio.dto';

@Injectable()
export class ReservaServicioService {
  constructor(
    @InjectRepository(ReservaServicio)
    private reservaServicioRepositorio: Repository<ReservaServicio>
  ) {}

  async create(createReservaServicioDto: CreateReservaServicioDto) {
    const reservaServicio = this.reservaServicioRepositorio.create(createReservaServicioDto);
    return await this.reservaServicioRepositorio.save(reservaServicio);
  }

  async findAll() {
    return await this.reservaServicioRepositorio.find();
  }

  async findOne(id: string) {
    const reservaServicioEncontrado = await this.reservaServicioRepositorio.findOneBy({ id });
    if (!reservaServicioEncontrado) {
      throw new NotFoundException("ReservaServicio no encontrado");
    }
    return reservaServicioEncontrado;
  }

  async update(id: string, updateReservaServicioDto: UpdateReservaServicioDto) {
    const reservaServicioEncontrado = await this.reservaServicioRepositorio.findOneBy({ id });
    if (!reservaServicioEncontrado) {
      throw new NotFoundException("ReservaServicio no encontrado");
    }
    await this.reservaServicioRepositorio.update(id, updateReservaServicioDto);
    return await this.reservaServicioRepositorio.findOneBy({ id });
  }

  async remove(id: string) {
    const reservaServicioEncontrado = await this.findOne(id);
    await this.reservaServicioRepositorio.remove(reservaServicioEncontrado as ReservaServicio);
    return { message: "El ReservaServicio fue eliminado" };
  }
}