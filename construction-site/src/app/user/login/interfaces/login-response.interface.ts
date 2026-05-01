import { UserResponse } from './user-response.interface';

export interface LoginResponseInterface {
  token: string;
  userEntity: UserResponse;
}
