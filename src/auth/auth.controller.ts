import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { Auth } from './decorators/auth.decorator';
import { GetUser } from './decorators/get-user.decorator';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { User } from './entities/user.entity';
import { Roles } from './interfaces/roles.interface';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión' })
  @ApiResponse({
    status: 201,
    description: 'Usuario autenticado exitosamente',
    schema: {
      example: {
        user: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          username: 'johndoe',
          email: 'john@example.com',
          roles: ['user'],
        },
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Credenciales inválidas',
  })
  @ApiUnauthorizedResponse({
    description: 'Email o contraseña incorrectos',
  })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('register')
  @ApiOperation({ summary: 'Registrar nuevo usuario' })
  @ApiResponse({
    status: 201,
    description: 'Usuario registrado exitosamente',
    schema: {
      example: {
        user: {
          id: '123e4567-e89b-12d3-a456-426614174000',
          username: 'johndoe',
          email: 'john@example.com',
          roles: ['user'],
        },
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Datos de registro inválidos o usuario ya existe',
  })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Get('test-private')
  @Auth(Roles.USER)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Ruta privada de prueba' })
  @ApiResponse({
    status: 200,
    description: 'Acceso exitoso a ruta privada',
    schema: {
      example: 'Successfully accessed private route',
    },
  })
  @ApiUnauthorizedResponse({
    description: 'No autorizado - Token inválido o no proporcionado',
  })
  testPrivate(@GetUser() user: User) {
    return 'Successfully accessed private route';
  }
}
