import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { accesoValido } from "@/lib/acceso";
import { listarNotificaciones } from "@/lib/notificaciones";

export async function GET() {
  const almacen = await cookies();
  const autorizado = accesoValido(almacen.get("equipo_acceso")?.value);

  if (!autorizado) {
    return NextResponse.json(
      { error: "Necesitas entrar al área del equipo para ver las notificaciones." },
      { status: 401 },
    );
  }

  const { notificaciones, origen } = await listarNotificaciones(30);

  return NextResponse.json(
    {
      notificaciones,
      origen,
      actualizadoEn: new Date().toISOString(),
    },
    {
      headers: {
        "cache-control": "no-store",
      },
    },
  );
}
