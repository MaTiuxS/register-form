import type { Request, Response } from "express";
import { RegisterUserDto, LoginUserDto } from "../dtos/auth.dto";
import { CustomError } from "../errors/custom.errors";
import { AuthService } from "../services/auth.service";

const authService = new AuthService();

export class AuthController {
  static register = async (req: Request, res: Response) => {
    try {
      const dto: RegisterUserDto = req.body;
      const result = await authService.register(dto);
      res.status(201).json(result);
    } catch (error) {
      if (error instanceof CustomError) {
        res.status(error.statusCode).json({ error: error.message });
        return;
      }
      console.error("[AuthController.register]", error);
      res.status(500).json({ error: "Error interno del servidor" });
    }
  };

  static login = async (req: Request, res: Response) => {
    try {
      const dto: LoginUserDto = req.body;
      const result = await authService.login(dto);
      res.status(200).json(result);
    } catch (error) {
      if (error instanceof CustomError) {
        res.status(error.statusCode).json({ error: error.message });
        return;
      }
      console.error("[AuthController.login]", error);
      res.status(500).json({ error: "Error interno del servidor" });
    }
  };
}
