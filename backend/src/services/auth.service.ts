import { userRepository } from "@/repositories/user.repository.js";
import { hashPassword, comparePassword } from "@/utils/password.js";
import { generateToken } from "@/utils/jwt.js";
import type { AuthResponse, UserDTO } from "@/types/index.js";

export class AuthService {
  async register(email: string, password: string): Promise<AuthResponse> {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new Error("EMAIL_EXISTS");
    }

    const passwordHash = await hashPassword(password);
    const user = await userRepository.create(email, passwordHash);

    const token = generateToken({ id: user.id, email: user.email });
    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
      },
    };
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error("INVALID_CREDENTIALS");
    }

    const isMatch = await comparePassword(password, user.password_hash);
    if (!isMatch) {
      throw new Error("INVALID_CREDENTIALS");
    }

    const token = generateToken({ id: user.id, email: user.email });
    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
      },
    };
  }

  async getProfile(userId: number): Promise<UserDTO | null> {
    const user = await userRepository.findById(userId);
    if (!user) return null;

    return {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
    };
  }
}

export const authService = new AuthService();
