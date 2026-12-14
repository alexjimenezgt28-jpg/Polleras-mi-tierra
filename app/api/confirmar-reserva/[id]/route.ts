import { NextRequest } from "next/server";
import { procesarConfirmacion } from "@/lib/confirmacion-correo";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const parametros = request.nextUrl.searchParams;

  return procesarConfirmacion({
    reservaId: id,
    tipo: parametros.get("tipo") ?? "",
    token: parametros.get("token") ?? "",
    headers: request.headers,
  });
}
