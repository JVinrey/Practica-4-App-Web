import { Module } from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { ClienteController } from './cliente.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { User } from 'src/users/entities/user.entity';
import { Ubicacion } from 'src/ubicacion/entities/ubicacion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cliente, User, Ubicacion])],
  controllers: [ClienteController],
  providers: [ClienteService],
})
export class ClienteModule {}
