/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserType } from '../users/entities/user.entity';
import { CreateAuthDto, SignUpDto } from './dto/create-auth.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private configService: ConfigService,
    private jwtService: JwtService,
  ) {}

  private async hashData(data: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(data, salt);
  }

  private async saveRefreshToken(userId: number, refreshToken: string) {
    const hashedToken = await this.hashData(refreshToken);
    await this.userRepository.update(userId, {
      refresh_token_hash: hashedToken,
    });
  }

  private generateTokens(userId: number, email: string, role: string) {
    const accessToken = this.jwtService.sign(
      { sub: userId, email: email, role: role },
      {
        secret: this.configService.getOrThrow<string>(
          'JWT_ACCESS_TOKEN_SECRET',
        ),
        expiresIn: '2h',
      },
    );
    const refreshToken = this.jwtService.sign(
      { sub: userId, email: email, role: role },
      {
        secret: this.configService.getOrThrow<string>(
          'JWT_REFRESH_TOKEN_SECRET',
        ),
        expiresIn: '7d',
      },
    );
    return { accessToken, refreshToken };
  }

  async signUp(signUpDto: SignUpDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: signUpDto.email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await this.hashData(signUpDto.password);

    const username = signUpDto.email.split('@')[0];

    const user = this.userRepository.create({
      username,
      email: signUpDto.email,
      password_hash: hashedPassword,
      user_type: UserType.CUSTOMER,
      is_active: true,
    });

    // Generate tokens
    const savedUser = await this.userRepository.save(user);
    const { accessToken, refreshToken } = this.generateTokens(
      savedUser.user_id,
      savedUser.email,
      savedUser.user_type,
    );

    await this.saveRefreshToken(savedUser.user_id, refreshToken);

    const { password_hash, refresh_token_hash, ...userWithoutSensitive } =
      savedUser as any;

    return {
      user: userWithoutSensitive,
      accessToken,
      refreshToken,
    };
  }

  async signIn(createAuthDto: CreateAuthDto) {
    const foundUser = await this.userRepository.findOne({
      where: { email: createAuthDto.email },
      select: ['user_id', 'email', 'password_hash', 'user_type', 'username'],
    });

    if (!foundUser) {
      throw new NotFoundException('User with that email not found');
    }

    const isPasswordValid = await bcrypt.compare(
      createAuthDto.password,
      foundUser.password_hash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid password');
    }

    const { accessToken, refreshToken } = this.generateTokens(
      foundUser.user_id,
      foundUser.email,
      foundUser.user_type,
    );

    await this.saveRefreshToken(foundUser.user_id, refreshToken);

    const { password_hash, ...userWithoutPassword } = foundUser as any;

    return {
      user: userWithoutPassword,
      accessToken,
      refreshToken,
    };
  }

  async signOut(userId: number) {
    const res = await this.userRepository
      .createQueryBuilder()
      .update(User)
      .set({ refresh_token_hash: () => 'NULL' })
      .where('user_id = :userId', { userId })
      .execute();

    if ((res.affected ?? 0) === 0) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }

    return { message: `User with id ${userId} signed out` };
  }
}
