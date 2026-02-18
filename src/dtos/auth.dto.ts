import { UserRole } from "@prisma/client";

export interface RegisterUserDto {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface LoginUserDto {
  email: string;
  password: string;
}
