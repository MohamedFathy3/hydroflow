import { ZodError } from "zod";

const messages: Record<number, string> = {
  0: "تعذر الاتصال بالخادم. تأكد من الاتصال وحاول مرة أخرى.",
  401: "سجّل الدخول أولًا للمتابعة.",
  419: "انتهت الجلسة. حدّث الصفحة وحاول مرة أخرى.",
  502: "وصل رد غير متوقع من الخادم. حاول مرة أخرى.",
  429: "محاولات كثيرة. انتظر دقيقة وحاول مرة أخرى.",
  500: "حدث خطأ في الخادم. حاول مرة أخرى.",
};

export class ApiError extends Error {
  constructor(readonly status: number, message?: string, readonly details: string[] = []) {
    super(messages[status] ?? message ?? messages[500]);
    this.name = "ApiError";
  }

  get unauthorized() {
    return this.status === 401;
  }
}

export function errorDetails(cause: unknown): string[] {
  return cause instanceof ApiError && cause.details.length ? cause.details : [errorMessage(cause)];
}

export function errorMessage(cause: unknown): string {
  if (cause instanceof ApiError) return cause.message;
  // أخطاء الفورم من Zod
  if (cause instanceof ZodError) return cause.issues[0]?.message ?? "راجع البيانات وحاول مرة أخرى.";
  return messages[500];
}
