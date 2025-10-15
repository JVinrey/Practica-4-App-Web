import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Servicio } from './entities/servicio.entity';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';

@Injectable()
export class ServicioService {
  constructor(
    @InjectRepository(Servicio)
    private servicioRepositorio: Repository<Servicio>
  ) {}

  async create(createServicioDto: CreateServicioDto) {
    const servicio = this.servicioRepositorio.create(createServicioDto);
    return await this.servicioRepositorio.save(servicio);
  }

  async findAll() {
    return await this.servicioRepositorio.find();
  }

  async findOne(id: string) {
    const servicioEncontrado = await this.servicioRepositorio.findOneBy({ id });
    if (!servicioEncontrado) {
      throw new NotFoundException(`Servicio con ID ${id} no encontrado`);
    }
    return servicioEncontrado;
  }

  async update(id: string, updateServicioDto: UpdateServicioDto) {
    const servicioEncontrado = await this.servicioRepositorio.findOneBy({ id });
    if (!servicioEncontrado) {
      throw new NotFoundException(`Servicio con ID ${id} no encontrado`);
    }
    await this.servicioRepositorio.update(id, updateServicioDto);
    return await this.servicioRepositorio.findOneBy({ id });
  }

  async remove(id: string) {
    const servicioEncontrado = await this.findOne(id);
    await this.servicioRepositorio.remove(servicioEncontrado as Servicio);
    return { message: `El servicio con ID ${id} fue eliminado` };
  }
}