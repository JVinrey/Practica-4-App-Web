import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reserva } from './entities/reserva.entity';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';

@Injectable()
export class ReservaService {
  constructor(
    @InjectRepository(Reserva)
    private reservaRepositorio: Repository<Reserva>
  ) {}

  async create(createReservaDto: CreateReservaDto) {
    const reserva = this.reservaRepositorio.create(createReservaDto);
    return await this.reservaRepositorio.save(reserva);
  }

  async findAll() {
    return await this.reservaRepositorio.find();
  }

  async findOne(id: string) {
    const reservaEncontrada = await this.reservaRepositorio.findOneBy({ id });
    if (!reservaEncontrada) {
      throw new NotFoundException("Reserva no encontrada");
    }
    return reservaEncontrada;
  }

  async update(id: string, updateReservaDto: UpdateReservaDto) {
    const reservaEncontrada = await this.reservaRepositorio.findOneBy({ id });
    if (!reservaEncontrada) {
      throw new NotFoundException("Reserva no encontrada");
    }
    await this.reservaRepositorio.update(id, updateReservaDto);
    return await this.reservaRepositorio.findOneBy({ id });
  }

  async remove(id: string) {
    const reservaEncontrada = await this.findOne(id);
    await this.reservaRepositorio.remove(reservaEncontrada as Reserva);
    return { message: "La reserva fue eliminada" };
  }
}