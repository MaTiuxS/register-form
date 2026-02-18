import { prisma } from "../config/db";
import { LoginUserDto, RegisterUserDto } from "../dtos/auth.dto";
import { CustomError } from "../errors/custom.errors";
import { comparePassword, hashPassword } from "../utils/auth";
import { generateJWT } from "../utils/generateJWT";

export class AuthService {
  async register(dto: RegisterUserDto) {
    const { name, email, password, role } = dto;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) throw new CustomError("El correo electrónico ya está en uso", 409);

    const hashedPassword = await hashPassword(password);

    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword, role },
    });

    const { password: _, ...userSafe } = newUser;
    return { message: "Usuario creado correctamente", data: userSafe };
  }

  async login({ email, password }: LoginUserDto) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new CustomError("Credenciales inválidas", 401);

    if (!user.isActive) throw new CustomError("El usuario no se encuentra activo", 403);

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) throw new CustomError("Credenciales inválidas", 401);

    const token = await generateJWT({ id: user.id, role: user.role });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
