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
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({
    type: 'text',
    nullable: false,
  })
  title: string;
  @Column({
    type: 'text',
    default: '',
  })
  description: string;
  @Column({
    type: 'date',
    nullable: false,
  })
  date: Date;
  @Column({
    type: 'int',
    nullable: false,
  })
  capacity: number;
  @Column({
    type: 'timestamp',
    nullable: false,
    default: new Date(),
  })
  createdAt: Date;
  @Column({
    type: 'timestamp',
    nullable: false,
    default: new Date(),
  })
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.events, { eager: true })
  organizer: User;

  @ManyToMany(() => User, (user) => user.attendedEvents, { eager: true })
  @JoinTable()
  attendees: User[];
}
