import { z } from "zod";
import { BaseService } from "@/features/shared/api/base-service";
import { brandSchema, catalogProductSchema, categorySchema, type Catalog, type ProductDetails } from "./catalog.schema";

export class CatalogService extends BaseService {
  async load(): Promise<Catalog<ProductDetails>> {
    const [categories, brands, products] = await Promise.all([
      this.getOne("/api/category-public", z.array(categorySchema)),
      this.getOne("/api/brand-public", z.array(brandSchema)),
      this.getAll("/api/product-public", catalogProductSchema),
    ]);
    return { categories, brands, products };
  }
}

export const catalogService = new CatalogService();
