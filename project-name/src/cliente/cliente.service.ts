import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { User } from 'src/users/entities/user.entity';
import { Ubicacion } from 'src/ubicacion/entities/ubicacion.entity';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Ubicacion)
    private readonly ubicacionRepository: Repository<Ubicacion>,
  ) {}

  async create(createClienteDto: CreateClienteDto) {
    const { telefono, user, ubicacion } = createClienteDto;

    const userNuevo = await this.userRepository.findOneBy({ id: user });
    if (!userNuevo) {
      throw new NotFoundException(`Usuario con ID ${user} no encontrado`);
    }

    const ubicacionR = await this.ubicacionRepository.findOneBy({ id: ubicacion });
    if (!ubicacionR) {
      throw new NotFoundException(`Ubicación con ID ${ubicacion} no encontrada`);
    }

    const cliente = this.clienteRepository.create({
      telefono,
      user: userNuevo,
      ubicacion: ubicacionR,
    });

    return this.clienteRepository.save(cliente);
  }

  async findAll() {
    return this.clienteRepository.find({
      relations: ['user', 'ubicacion'],
    });
  }

  async findOne(id: string) {
    const cliente = await this.clienteRepository.findOne({
      where: { id },
      relations: ['user', 'ubicacion'],
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    return cliente;
  }

  async update(id: string, updateClienteDto: Partial<CreateClienteDto>) {
    const cliente = await this.clienteRepository.findOne({
      where: { id },
      relations: ['user', 'ubicacion'],
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    if (updateClienteDto.telefono !== undefined) {
      cliente.telefono = updateClienteDto.telefono;
    }

    if (updateClienteDto.user) {
      const userNuevo = await this.userRepository.findOneBy({ id: updateClienteDto.user });
      if (!userNuevo) throw new NotFoundException(`Usuario con ID ${updateClienteDto.user} no encontrado`);
      cliente.user = userNuevo;
    }

    if (updateClienteDto.ubicacion) {
      const ubicacionR = await this.ubicacionRepository.findOneBy({ id: updateClienteDto.ubicacion });
      if (!ubicacionR) throw new NotFoundException(`Ubicación con ID ${updateClienteDto.ubicacion} no encontrada`);
      cliente.ubicacion = ubicacionR;
    }

    return this.clienteRepository.save(cliente);
  }


  async remove(id: string) {
    const cliente = await this.findOne(id);
    await this.clienteRepository.remove(cliente);
    return { message: 'Cliente eliminado correctamente' };
  }
}
