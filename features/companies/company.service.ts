import { BaseService, type ListFilters } from "@/features/shared/api/base-service";
import {
  companyProfileSchema, companySchema, editCompanySchema, newCompanySchema,
  type Company, type CompanyFormInput, type CompanyProfileInput, type CompanyStatus,
} from "./company.schema";

export class CompanyService extends BaseService {
  list(filters: ListFilters) {
    return this.getPage("/api/company", companySchema, this.toParams(filters));
  }

  all(): Promise<Company[]> {
    return this.getAll("/api/company", companySchema);
  }

  async create(input: CompanyFormInput): Promise<void> {
    await this.api.send("POST", "/api/company", newCompanySchema.parse({ ...input, status: "نشطة" }));
  }

  async update(id: number, input: CompanyFormInput): Promise<void> {
    await this.api.send("PUT", `/api/company/${id}`, editCompanySchema.parse(input));
  }

  changeStatus(id: number, status: CompanyStatus) {
    return this.sendFor("PUT", `/api/company/${id}/status`, companySchema, { status });
  }

  // الشركة بتعدل بياناتها هي
  updateProfile(input: CompanyProfileInput) {
    return this.sendFor("POST", "/api/update-company", companySchema, companyProfileSchema.parse(input));
  }
}

export const companyService = new CompanyService();
