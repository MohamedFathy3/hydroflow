import "server-only";
import { cache } from "react";
import { visitorApi } from "@/features/shared/api/server-api";
import { AdminAuthService, CompanyAuthService, CustomerAuthService } from "./auth.service";

// null معناها مفيش حد عامل دخول
export const currentCustomer = cache(async () => new CustomerAuthService(await visitorApi()).current());
export const currentAdmin = cache(async () => new AdminAuthService(await visitorApi()).current());
export const currentCompany = cache(async () => new CompanyAuthService(await visitorApi()).current());
