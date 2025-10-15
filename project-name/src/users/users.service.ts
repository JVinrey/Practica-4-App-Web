import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  
  constructor(
    @InjectRepository(User)
    private Userrepositorio: Repository<User>
  ){}

  async create(createUserDto: CreateUserDto) {
    const User = this.Userrepositorio.create(createUserDto);
    return await this.Userrepositorio.save(User);
  }

  async findAll() {
    return await this.Userrepositorio.find();
  }

  async findOne(id: string) {
    const userEncontrado = await this.Userrepositorio.findOneBy({ id: id })
    if (!userEncontrado) {
      throw new NotFoundException("No se encontró el usuario")
    }
    return await this.Userrepositorio.findOneBy({ id: id });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {

    const userEncontrado = await this.Userrepositorio.findOneBy({ id: id })
    if (!userEncontrado) {
      throw new NotFoundException("Usuario no encontrado")
    }
    
    await this.Userrepositorio.update(id, updateUserDto)

    const userActualizado = await this.Userrepositorio.findOneBy({ id: id })
    return userActualizado;

  }

  async remove(id: string) {
    const userEncontrado = await this.findOne(id)
    await this.Userrepositorio.remove(userEncontrado as User)
    return {message: "El usuario fue eliminado"}

  }
}
