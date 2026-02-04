import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(UserEntity) private repo: Repository<UserEntity>) {}

  findAll(): Promise<UserEntity[]> {
    return this.repo.find();
  }

  findByEmail(email: string): Promise<UserEntity | null> {
    return this.repo.findOneBy({ email });
  }

  async create(name: string, email: string, password?: string): Promise<UserEntity> {
    const user = new UserEntity();
    user.name = name;
    user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);
    return this.repo.save(user);
  }

  async validatePassword(user: UserEntity, plain: string): Promise<boolean> {
    if (!user || !user.password) return false;
    return bcrypt.compare(plain, user.password);
  }
}
