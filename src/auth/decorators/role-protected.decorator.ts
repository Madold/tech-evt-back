import { SetMetadata } from '@nestjs/common';
import { Roles } from '../interfaces/roles.interface';

export const META_ROLES = 'roles';

export const RoleProtected = (...roles: Roles[]) =>
  SetMetadata(META_ROLES, roles);
