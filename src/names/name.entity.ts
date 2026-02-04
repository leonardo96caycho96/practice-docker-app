import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'names' })
export class NameEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;
}
