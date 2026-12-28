import type { NextRequest } from "next/server";
import { BackendProxy } from "@/features/shared/api/backend-proxy";

const proxy = new BackendProxy();

type Context = { params: Promise<{ path: string[] }> };
const handle = async (request: NextRequest, { params }: Context) => proxy.handle(request, request.cookies.getAll(), (await params).path);

export { handle as GET, handle as POST, handle as PUT, handle as DELETE };
