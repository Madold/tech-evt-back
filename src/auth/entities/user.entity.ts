import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Roles } from '../interfaces/roles.interface';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column('text', { unique: true })
  username: string;
  @Column('text', { unique: true })
  email: string;
  @Column('text', { select: false })
  password: string;
  @Column('text', { array: true, default: [Roles.USER] })
  roles: string[];
}
