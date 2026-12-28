import type { ZodType } from "zod";
import { companySchema, type Company } from "@/features/companies/company.schema";
import { ApiError } from "@/features/shared/api/api-error";
import { BaseService } from "@/features/shared/api/base-service";
import {
  adminAccountSchema, customerAccountSchema, loginSchema, profileSchema, registerSchema,
  type AdminAccount, type CustomerAccount, type LoginInput, type ProfileInput, type RegisterInput,
} from "./auth.schema";

type AuthPaths = { login: string; logout: string; current: string };

// نفس خطوات الدخول للعميل والشركة والأدمن، والفرق في الروابط وشكل الحساب بس
export abstract class AuthService<Account> extends BaseService {
  protected abstract readonly paths: AuthPaths;
  protected abstract readonly schema: ZodType<Account>;

  async login(input: LoginInput): Promise<Account> {
    await this.api.send("POST", this.paths.login, loginSchema.parse(input));
    return this.getOne(this.paths.current, this.schema);
  }

  async logout(): Promise<void> {
    await this.api.send("POST", this.paths.logout);
  }

  // null معناها مفيش حد عامل دخول
  async current(): Promise<Account | null> {
    try {
      return await this.getOne(this.paths.current, this.schema);
    } catch (cause) {
      if (cause instanceof ApiError && cause.unauthorized) return null;
      throw cause;
    }
  }
}

export class CustomerAuthService extends AuthService<CustomerAccount> {
  protected readonly paths = { login: "/login", logout: "/logout", current: "/api/check-auth" };
  protected readonly schema = customerAccountSchema;

  async register(input: RegisterInput): Promise<void> {
    await this.api.send("POST", "/register", registerSchema.parse(input));
  }

  updateProfile(input: ProfileInput): Promise<CustomerAccount> {
    return this.sendFor("POST", "/api/update-user", this.schema, profileSchema.parse(input));
  }
}

export class CompanyAuthService extends AuthService<Company> {
  protected readonly paths = { login: "/api/company/login", logout: "/api/company-logout", current: "/api/get-company" };
  protected readonly schema = companySchema;
}

export class AdminAuthService extends AuthService<AdminAccount> {
  protected readonly paths = { login: "/api/admin/login", logout: "/api/admin-logout", current: "/api/get-admin" };
  protected readonly schema = adminAccountSchema;
}

export const customerAuth = new CustomerAuthService();
export const companyAuth = new CompanyAuthService();
export const adminAuth = new AdminAuthService();
