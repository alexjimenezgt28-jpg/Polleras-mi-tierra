import { NextRequest } from "next/server";
import { procesarConfirmacion } from "@/lib/confirmacion-correo";

// Se conserva esta ruta para que los correos ya enviados sigan funcionando.
// Los enlaces nuevos usan /api/confirmar-reserva/[id].
export async function GET(request: NextRequest) {
  const parametros = request.nextUrl.searchParams;

  return procesarConfirmacion({
    reservaId: parametros.get("reserva") ?? "",
    tipo: parametros.get("tipo") ?? "",
    token: parametros.get("token") ?? "",
    headers: request.headers,
  });
}
