import { BaseService } from "@/features/shared/api/base-service";
import { adminOverviewSchema, companyOverviewSchema, customerOverviewSchema } from "./dashboard.schema";

export class DashboardService extends BaseService {
  admin() {
    return this.getOne("/api/dashboard", adminOverviewSchema);
  }

  company() {
    return this.getOne("/api/company-dashboard", companyOverviewSchema);
  }

  customer() {
    return this.getOne("/api/my-dashboard", customerOverviewSchema);
  }
}

export const dashboardService = new DashboardService();
