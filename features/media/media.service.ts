import { z } from "zod";
import { BaseService } from "@/features/shared/api/base-service";

const mediaSchema = z.object({ id: z.number(), fullUrl: z.string() });

// الصورة بتترفع الأول، وبعدين الـ id بتاعها يتبعت مع المنتج
export class MediaService extends BaseService {
  upload(file: File) {
    const form = new FormData();
    form.append("file", file);
    return this.sendFor("POST", "/api/media", mediaSchema, form);
  }
}

export const mediaService = new MediaService();
