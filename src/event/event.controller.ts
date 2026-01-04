import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { User } from 'src/auth/entities/user.entity';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { Event } from './entities/event.entity';
import { EventService } from './event.service';

@ApiTags('Events')
@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  // CRUD Operations

  @Post()
  @Auth()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear un nuevo evento' })
  @ApiResponse({
    status: 201,
    description: 'Evento creado exitosamente',
    type: Event,
  })
  @ApiBadRequestResponse({
    description: 'Datos inválidos',
  })
  @ApiUnauthorizedResponse({
    description: 'No autorizado - Token inválido o no proporcionado',
  })
  create(@Body() createEventDto: CreateEventDto, @GetUser() user: User) {
    return this.eventService.create(createEventDto, user);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los eventos con paginación' })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Número de elementos por página (por defecto: 10)',
  })
  @ApiQuery({
    name: 'offset',
    required: false,
    type: Number,
    description: 'Número de elementos a saltar (por defecto: 0)',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de eventos obtenida exitosamente',
    type: [Event],
  })
  findAll(@Query() paginationDto: PaginationDto) {
    return this.eventService.findAll(paginationDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un evento por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID del evento',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'Evento encontrado',
    type: Event,
  })
  @ApiNotFoundResponse({
    description: 'Evento no encontrado',
  })
  @ApiBadRequestResponse({
    description: 'UUID inválido',
  })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventService.findOne(id);
  }

  @Patch(':id')
  @Auth()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar un evento' })
  @ApiParam({
    name: 'id',
    description: 'UUID del evento',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'Evento actualizado exitosamente',
    type: Event,
  })
  @ApiNotFoundResponse({
    description: 'Evento no encontrado',
  })
  @ApiBadRequestResponse({
    description: 'Datos inválidos o UUID inválido',
  })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateEventDto: UpdateEventDto,
  ) {
    return this.eventService.update(id, updateEventDto);
  }

  @Delete(':id')
  @Auth()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar un evento' })
  @ApiParam({
    name: 'id',
    description: 'UUID del evento',
    type: String,
  })
  @ApiResponse({
    status: 200,
    description: 'Evento eliminado exitosamente',
    schema: {
      example: { message: 'Event deleted successfully' },
    },
  })
  @ApiNotFoundResponse({
    description: 'Evento no encontrado',
  })
  @ApiBadRequestResponse({
    description: 'UUID inválido',
  })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventService.remove(id);
  }

  //Other Operations

  @Post('attend/:eventId')
  @Auth()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Inscribirse a un evento' })
  @ApiParam({
    name: 'eventId',
    description: 'UUID del evento',
    type: String,
  })
  @ApiResponse({
    status: 201,
    description: 'Inscripción exitosa al evento',
    type: Event,
  })
  @ApiNotFoundResponse({
    description: 'Evento no encontrado',
  })
  @ApiBadRequestResponse({
    description: 'UUID inválido o evento lleno',
  })
  @ApiUnauthorizedResponse({
    description: 'No autorizado - Token inválido o no proporcionado',
  })
  attend(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @GetUser() user: User,
  ) {
    return this.eventService.attend(eventId, user);
  }
}
