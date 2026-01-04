import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/auth/entities/user.entity';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { Repository } from 'typeorm';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { Event } from './entities/event.entity';

@Injectable()
export class EventService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
  ) {}

  async create(createEventDto: CreateEventDto, user: User) {
    const event = this.eventRepository.create({
      ...createEventDto,
      organizer: user,
    });
    return await this.eventRepository.save(event);
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    const events = await this.eventRepository.find({
      take: limit,
      skip: offset,
    });

    return events;
  }

  async findOne(id: string) {
    try {
      const event = await this.eventRepository.findOneBy({ id });

      if (!event) {
        throw new BadRequestException(`Event with id ${id} not found`);
      }

      return event;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async update(id: string, updateEventDto: UpdateEventDto) {
    try {
      const event = await this.eventRepository.preload({
        id,
        ...updateEventDto,
      });
      if (!event) {
        throw new BadRequestException(`Event with id ${id} not found`);
      }
      return await this.eventRepository.save(event);
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    try {
      const event = await this.eventRepository.findOneBy({ id });
      if (!event) {
        throw new BadRequestException(`Event with id ${id} not found`);
      }
      return await this.eventRepository.remove(event);
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') {
      throw new BadRequestException('Event already exists');
    }
    throw new InternalServerErrorException('Unexpected error');
  }

  async attend(eventId: string, user: User) {
    try {
      const event = await this.eventRepository.findOneBy({ id: eventId });

      if (!event) {
        throw new BadRequestException(`Event with id ${eventId} not found`);
      }

      if (event.attendees.some((attendee) => attendee.id === user.id)) {
        throw new BadRequestException('User already attends this event');
      }

      event.attendees.push(user);
      return await this.eventRepository.save(event);
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }
}
