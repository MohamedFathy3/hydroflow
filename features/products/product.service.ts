import type { ZodType } from "zod";
import type { ApiClient } from "@/features/shared/api/api-client";
import { mediaService, type MediaService } from "@/features/media/media.service";
import { BaseService, type ListFilters, type Page } from "@/features/shared/api/base-service";
import { adminProductFormSchema, importResultSchema, managedProductSchema, productFormSchema, PUBLISHED, type ImportResult, type ManagedProduct, type ProductForm } from "./product.schema";

export abstract class ProductService extends BaseService {
  protected abstract readonly path: string;
  protected abstract readonly form: ZodType<object>;

  constructor(api?: ApiClient, private readonly media: MediaService = mediaService) {
    super(api);
  }

  list(filters: ListFilters): Promise<Page<ManagedProduct>> {
    return this.getPage(this.path, managedProductSchema, {
      ...this.toParams(filters), order_by: "id", order_by_direction: "desc",
    });
  }

  async create(form: ProductForm, image: File | null): Promise<void> {
    await this.api.send("POST", this.path, await this.payload(form, image));
  }

  async update(id: number, form: ProductForm, image: File | null): Promise<void> {
    await this.api.send("PUT", `${this.path}/${id}`, await this.payload(form, image));
  }

  private async payload(form: ProductForm, image: File | null): Promise<object> {
    const data = this.form.parse(form);
    return image ? { ...data, image: (await this.media.upload(image)).id } : data;
  }
}

export class CompanyProductService extends ProductService {
  protected readonly path = "/api/my-products";
  protected readonly form = productFormSchema;
}

export class AdminProductService extends ProductService {
  protected readonly path = "/api/product";
  protected readonly form = adminProductFormSchema;

  async publish(id: number): Promise<void> {
    await this.api.send("PUT", `${this.path}/${id}/status`, { status: PUBLISHED });
  }

  // ملف Excel فيه كل المنتجات
  exportSheet(): Promise<Blob> {
    return this.api.download(`${this.path}/export`);
  }

  importSheet(file: File): Promise<ImportResult> {
    const form = new FormData();
    form.append("file", file);
    return this.sendFor("POST", `${this.path}/import`, importResultSchema, form);
  }
}

export const companyProducts = new CompanyProductService();
export const adminProducts = new AdminProductService();
