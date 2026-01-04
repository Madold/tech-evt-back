import { ApiProperty } from '@nestjs/swagger';
import { Event } from 'src/event/entities/event.entity';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Roles } from '../interfaces/roles.interface';

@Entity('users')
export class User {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'UUID del usuario',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'johndoe',
    description: 'Nombre de usuario',
  })
  @Column('text', { unique: true })
  username: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'Email del usuario',
  })
  @Column('text', { unique: true })
  email: string;

  @Column('text', { select: false })
  password: string;

  @ApiProperty({
    example: ['user'],
    description: 'Roles del usuario',
    enum: Roles,
    isArray: true,
  })
  @Column('text', { array: true, default: [Roles.USER] })
  roles: string[];

  @ApiProperty({
    description: 'Eventos organizados por el usuario',
    type: () => [Event],
  })
  @OneToMany(() => Event, (event) => event.organizer)
  events: Event[];

  @ApiProperty({
    description: 'Eventos a los que está inscrito el usuario',
    type: () => [Event],
  })
  @ManyToMany(() => Event, (event) => event.attendees)
  attendedEvents: Event[];

  @BeforeInsert()
  checkFieldsBeforeInsert() {
    this.email = this.email.toLowerCase().trim();
    this.username = this.username.toLowerCase().trim();
  }

  @BeforeUpdate()
  checkFieldsBeforeUpdate() {
    this.email = this.email.toLowerCase().trim();
    this.username = this.username.toLowerCase().trim();
  }
}
