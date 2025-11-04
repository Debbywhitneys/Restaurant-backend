import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // ✅ CREATE USER
  async create(createUserDto: CreateUserDto) {
    try {
      const existingUser = await this.userRepository.findOne({
        where: { email: createUserDto.email },
      });

      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      const password_hash = await bcrypt.hash(createUserDto.password, 10);

      const user = this.userRepository.create({
        username: createUserDto.username,
        email: createUserDto.email,
        password_hash,
        user_type: createUserDto.user_type,
        is_active: createUserDto.is_active ?? true,
      });

      const savedUser = await this.userRepository.save(user);
      const {
        password_hash: _,
        refresh_token_hash,
        ...rest
      } = savedUser as any;
      return rest;
    } catch (error) {
      if (error instanceof ConflictException) throw error;
      throw new HttpException(
        `Failed to create user: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ FIND ALL USERS
  async findAll() {
    try {
      const users = await this.userRepository.find();
      return users.map((u: any) => {
        const { password_hash, refresh_token_hash, ...rest } = u;
        return rest;
      });
    } catch (error) {
      throw new HttpException(
        'Error fetching users',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ FIND ONE USER
  async findOne(id: number) {
    try {
      const user = await this.userRepository.findOne({
        where: { user_id: id },
      });
      if (!user) throw new NotFoundException(`User with id ${id} not found`);
      const { password_hash, refresh_token_hash, ...rest } = user as any;
      return rest;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error while finding user',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ UPDATE USER
  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const existingUser = await this.userRepository.findOne({
        where: { user_id: id },
      });
      if (!existingUser)
        throw new NotFoundException(`User with id ${id} not found`);

      const partial: any = { ...updateUserDto };

      if (updateUserDto.password) {
        partial.password_hash = await bcrypt.hash(updateUserDto.password, 10);
        delete partial.password;
      }

      await this.userRepository.update(id, partial);
      const updatedUser = await this.userRepository.findOne({
        where: { user_id: id },
      });

      if (!updatedUser)
        throw new NotFoundException(`User with id ${id} not found`);

      const { password_hash, refresh_token_hash, ...rest } = updatedUser as any;
      return rest;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error while updating the user',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ DELETE USER
  async remove(id: number) {
    try {
      const user = await this.userRepository.findOne({
        where: { user_id: id },
      });
      if (!user) throw new NotFoundException(`User with id ${id} not found`);

      const result = await this.userRepository.delete(id);
      if (result.affected === 0) throw new NotFoundException(`User not found`);

      return { message: 'User deleted successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new HttpException(
        'Error deleting the user',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
