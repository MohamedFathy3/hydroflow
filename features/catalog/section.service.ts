import type { ZodType } from "zod";
import type { ApiClient } from "@/features/shared/api/api-client";
import { mediaService, type MediaService } from "@/features/media/media.service";
import { BaseService, type ListFilters, type Page } from "@/features/shared/api/base-service";
import { brandFormSchema, categoryFormSchema, sectionSchema, type Section, type SectionForm } from "./section.schema";

// إدارة الأدمن للتصنيفات والعلامات التجارية: نفس الخطوات، والفرق في الرابط وحقول الفورم
export abstract class SectionService extends BaseService {
  protected abstract readonly path: string;
  protected abstract readonly form: ZodType<object>;

  constructor(api?: ApiClient, private readonly media: MediaService = mediaService) {
    super(api);
  }

  list(filters: ListFilters): Promise<Page<Section>> {
    return this.getPage(this.path, sectionSchema, this.toParams(filters));
  }

  all(): Promise<Section[]> {
    return this.getAll(this.path, sectionSchema);
  }

  async save(id: number | null, input: SectionForm, image: File | null): Promise<void> {
    const data = this.form.parse(input);
    const body = image ? { ...data, image: (await this.media.upload(image)).id } : data;
    await (id ? this.api.send("PUT", `${this.path}/${id}`, body) : this.api.send("POST", this.path, body));
  }
}

export class CategoryService extends SectionService {
  protected readonly path = "/api/category";
  protected readonly form = categoryFormSchema;
}

export class BrandService extends SectionService {
  protected readonly path = "/api/brand";
  protected readonly form = brandFormSchema;
}

export const categoryService = new CategoryService();
export const brandService = new BrandService();
