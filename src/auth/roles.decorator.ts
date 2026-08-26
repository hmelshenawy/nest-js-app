import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../users/enums/user.role.enum';

export const ROLES_KEY = 'roles';

export function Roles(...roles: UserRole[]) {
  console.log("rooles", roles)
  const metaData = SetMetadata(ROLES_KEY, roles)
  console.log("dtamet", metaData)
  return metaData;
}