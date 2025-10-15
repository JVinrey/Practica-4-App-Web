import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Ubicacion } from './entities/ubicacion.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UbicacionService {
  constructor(
    @InjectRepository(Ubicacion)
    private UbicacionRepositorio: Repository<Ubicacion>
  ){}
  async create(createUbicacionDto: CreateUbicacionDto) {
    const ubicacion = this.UbicacionRepositorio.create(createUbicacionDto);
    return await this.UbicacionRepositorio.save(ubicacion);
  }

  async findAll() {
    return await this.UbicacionRepositorio.find();
  }

  async findOne(id: string) {
    const ubicacionEncontrada = await this.UbicacionRepositorio.findOneBy({ id: id })
    if (!ubicacionEncontrada) {
      throw new NotFoundException("Ubicación no encontrada")
    }
    return await this.UbicacionRepositorio.findOneBy({ id: id });
  }

  async update(id: string, updateUbicacionDto: UpdateUbicacionDto) {
    const ubicacionEncontrada = await this.UbicacionRepositorio.findOneBy({ id: id });
    if (!ubicacionEncontrada) {
      throw new NotFoundException("Ubicación no encontrada");
    }
    await this.UbicacionRepositorio.update(id, updateUbicacionDto);

    const ubicacionActualizada = await this.UbicacionRepositorio.findOneBy({ id: id })
    return ubicacionActualizada;
  }

  async remove(id: string) {
    const ubicacionEncontrada = await this.findOne(id);
    await this.UbicacionRepositorio.remove(ubicacionEncontrada as Ubicacion);
    return {message: "La ubicacion fue eliminada"};
  }
}
