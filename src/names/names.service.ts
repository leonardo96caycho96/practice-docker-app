import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NameEntity } from './name.entity';

@Injectable()
export class NamesService {
  constructor(@InjectRepository(NameEntity) private repo: Repository<NameEntity>) {}

  findAll(): Promise<NameEntity[]> {
    return this.repo.find();
  }

  create(name: string): Promise<NameEntity> {
    const e = new NameEntity();
    e.name = name;
    return this.repo.save(e);
  }
}
