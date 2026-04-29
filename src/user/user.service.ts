import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';


@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(dto: CreateUserDto) {
    const user = this.userRepository.create(dto);
    return await this.userRepository.save(user);
  }

  findMany() {
    return this.userRepository.find();
  }

  async findOne(id: number) {
    const userFound = await this.userRepository.findOne({ where: { id } });

    if (!userFound) {
      throw new NotFoundException(`User with ID ${id} doesn't exist`);
    }

    return userFound;
  }

  async update(id: number, dto: CreateUserDto) {
    const userUpdate = await this.userRepository.findOne({ where: { id } });

    if (!userUpdate) {
      throw new NotFoundException(`User with ID ${id} doesn't exist`);
    }

    Object.assign(userUpdate, dto);

    return await this.userRepository.save(userUpdate);
  }

  async upgrade(id: number, dto: CreateUserDto) {
    const userUpgrade = await this.userRepository.findOne({ where: { id: id } });

    if (!userUpgrade) {
      throw new NotFoundException(`User with ID ${id} doesn't exist`);
    }

    Object.assign(userUpgrade, dto);

    return await this.userRepository.save(userUpgrade);

    // return await this.userRepository.update(id, dto);
  }

  async remove(id: number) {
    const userDeleted = await this.userRepository.findOne({ where: { id } });

    if (!userDeleted) {
      throw new NotFoundException(`User with ID ${id} doesn't exist`);
    }

    return await this.userRepository.remove(userDeleted);
  }

  async removeAll() {
    return await this.userRepository.clear();
  }
} 