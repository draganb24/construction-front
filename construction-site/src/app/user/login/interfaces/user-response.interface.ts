import { UserRoles } from '../enums/user-roles.enum';

export interface UserResponse {
  id: number;
  fullName: string;
  email: string;
  userRole: UserRoles;
}
