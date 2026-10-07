import { api } from "@/services/api";
import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  VerifyEmailPayload,
  VerifyEmailResponse,
  ResendCodeResponse,
} from "@/types/auth";

export function registerUser(payload: RegisterPayload) {
  return api.post<RegisterResponse>("/auth/register", payload);
}

export function verifyEmailCode(payload: VerifyEmailPayload) {
  return api.post<VerifyEmailResponse>("/auth/verify-email", payload);
}

export function resendVerificationCode(email: string) {
  return api.post<ResendCodeResponse>("/auth/resend-code", { email });
}

export function loginUser(payload: LoginPayload) {
  return api.post<LoginResponse>("/auth/login", payload);
}
