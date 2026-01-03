import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { User } from './entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.userRepository.findOne({
      where: { email },
      select: { email: true, username: true, id: true, roles: true },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!bcrypt.compare(password, user.password)) {
      throw new UnauthorizedException('Invalid credentials');
    }

    //TODO: Generate JWT
    return user;
  }

  async register(registerDto: RegisterDto) {
    const { email, password, username } = registerDto;
    const encryptedPassword = await bcrypt.hash(password, 10);

    const userExists = await this.userRepository.findOne({
      where: { email },
    });

    if (userExists) {
      throw new BadRequestException('User already exists with this email');
    }

    const usernameExists = await this.userRepository.findOne({
      where: { username },
    });

    if (usernameExists) {
      throw new BadRequestException('User already exists with this username');
    }

    const user = this.userRepository.create({
      email,
      password: encryptedPassword,
      username,
    });

    return await this.userRepository.save(user);
  }
}
