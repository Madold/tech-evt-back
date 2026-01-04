import { ApiProperty } from '@nestjs/swagger';
import { User } from 'src/auth/entities/user.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('tech-events')
export class Event {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'UUID del evento',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'Tech Summit 2026',
    description: 'Título del evento',
  })
  @Column({
    type: 'text',
    nullable: false,
  })
  title: string;

  @ApiProperty({
    example: 'Conferencia anual de tecnología',
    description: 'Descripción del evento',
  })
  @Column({
    type: 'text',
    default: '',
  })
  description: string;

  @ApiProperty({
    example: '2026-06-15',
    description: 'Fecha del evento',
  })
  @Column({
    type: 'date',
    nullable: false,
  })
  date: Date;

  @ApiProperty({
    example: 100,
    description: 'Capacidad máxima del evento',
  })
  @Column({
    type: 'int',
    nullable: false,
  })
  capacity: number;

  @ApiProperty({
    example: '2026-01-03T10:00:00.000Z',
    description: 'Fecha de creación del evento',
  })
  @Column({
    type: 'timestamp',
    nullable: false,
    default: new Date(),
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-01-03T10:00:00.000Z',
    description: 'Fecha de última actualización del evento',
  })
  @Column({
    type: 'timestamp',
    nullable: false,
    default: new Date(),
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'Usuario organizador del evento',
    type: () => User,
  })
  @ManyToOne(() => User, (user) => user.events, { eager: true })
  organizer: User;

  @ApiProperty({
    description: 'Usuarios inscritos al evento',
    type: () => [User],
  })
  @ManyToMany(() => User, (user) => user.attendedEvents, { eager: true })
  @JoinTable()
  attendees: User[];
}
