// Registro trazable de consentimiento (evidencia para la SIC/ANTAI).
// Guarda fecha, hora, canal de origen, IP, navegador y la versión + hash del
// documento aceptado. Escribe a un archivo de solo-agregar (JSON Lines) y, si el
// almacenamiento falla, degrada a memoria sin romper la reserva del cliente.

import { createHash, randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import { db } from "@/src/prisma/db";
import { hayConexionConfigurada } from "@/lib/catalogo-db";
import {
  DOCUMENTOS_LEGALES,
  type DocumentoLegal,
  type SlugLegal,
} from "@/lib/legal-contenido";

export type DocumentoAceptado = {
  slug: SlugLegal;
  version: string;
  hash: string;
};

export type RegistroConsentimiento = {
  id: string;
  aceptadoEn: string;
  origen: string;
  correo: string | null;
  reservaId: string | null;
  ip: string;
  navegador: string;
  documentos: DocumentoAceptado[];
};
const globalConsentimiento = globalThis as typeof globalThis & {
  __consentimientosEnMemoria?: RegistroConsentimiento[];
};

const consentimientosEnMemoria: RegistroConsentimiento[] =
  globalConsentimiento.__consentimientosEnMemoria ??
  (globalConsentimiento.__consentimientosEnMemoria = []);

// Carpeta fuera de git (ver .gitignore). Contiene datos personales: no versionar.
const carpetaDatos = path.join(process.cwd(), "data");
const archivoConsentimientos = path.join(carpetaDatos, "consentimientos.jsonl");

export function hashDocumento(documento: DocumentoLegal): string {
  // Se hashea el contenido canónico para probar exactamente qué texto se aceptó.
  return createHash("sha256")
    .update(JSON.stringify({ slug: documento.slug, version: documento.version, secciones: documento.secciones }))
    .digest("hex");
}

// Extrae IP y navegador de la petición actual. Se usa tras el proxy/CDN si existe.
export async function contextoPeticion(): Promise<{ ip: string; navegador: string }> {
  const cabeceras = await headers();
  const reenviada = cabeceras.get("x-forwarded-for") ?? "";
  const ip = reenviada.split(",")[0]?.trim() || cabeceras.get("x-real-ip") || "";
  const navegador = cabeceras.get("user-agent") ?? "";
  return { ip, navegador };
}

// Arma la evidencia de los documentos aceptados (términos y privacidad por defecto).
export function documentosAceptados(slugs: SlugLegal[]): DocumentoAceptado[] {
  return slugs.map((slug) => {
    const documento = DOCUMENTOS_LEGALES[slug];
    return { slug, version: documento.version, hash: hashDocumento(documento) };
  });
}

export async function registrarConsentimiento(datos: {
  origen: string;
  correo: string | null;
  reservaId: string | null;
  documentos: DocumentoAceptado[];
}): Promise<RegistroConsentimiento> {
  const { ip, navegador } = await contextoPeticion();
  const registro: RegistroConsentimiento = {
    id: randomUUID(),
    aceptadoEn: new Date().toISOString(),
    origen: datos.origen,
    correo: datos.correo,
    reservaId: datos.reservaId,
    ip,
    navegador,
    documentos: datos.documentos,
  };

  // Siempre queda en memoria para consulta inmediata desde el panel interno.
  consentimientosEnMemoria.unshift(registro);

  try {
    await mkdir(carpetaDatos, { recursive: true });
    await appendFile(archivoConsentimientos, `${JSON.stringify(registro)}\n`, "utf8");
  } catch {
    // Si el almacenamiento no está disponible, no interrumpimos el flujo del cliente.
    // La evidencia queda al menos en memoria; el fallo se refleja en el log del servidor.
    console.error("No se pudo persistir el consentimiento en disco.");
  }

  // La base de datos es la fuente consultable y auditable. Una fila por documento
  // facilita probar exactamente qué versión y texto aceptó la persona.
  if (hayConexionConfigurada()) {
    try {
      await db.transaction(async (tx) => {
        for (const documento of datos.documentos) {
          await tx.orm.public.Consentimiento.create({
            id: randomUUID(),
            grupoId: registro.id,
            origen: registro.origen,
            documento: documento.slug,
            version: documento.version,
            hash: documento.hash,
            correo: registro.correo,
            reservaId: registro.reservaId,
            ip: registro.ip === "" ? null : registro.ip,
            userAgent: registro.navegador === "" ? null : registro.navegador,
            aceptadoEn: new Date(registro.aceptadoEn),
          });
        }
      });
    } catch {
      // Nunca bloqueamos una reserva por un fallo al guardar la evidencia:
      // el archivo JSONL y la memoria ya conservan el registro.
      console.error("No se pudo guardar el consentimiento en la base de datos.");
    }
  }

  return registro;
}

// Lectura para el panel interno (más reciente primero). Si hay base de datos,
// reconstruye los grupos de consentimiento a partir de las filas guardadas.
export async function listarConsentimientos(): Promise<RegistroConsentimiento[]> {
  if (!hayConexionConfigurada()) {
    return [...consentimientosEnMemoria];
  }

  try {
    const filas = await db.orm.public.Consentimiento
      .select(
        "grupoId",
        "origen",
        "documento",
        "version",
        "hash",
        "correo",
        "reservaId",
        "ip",
        "userAgent",
        "aceptadoEn",
      )
      .orderBy((fila) => fila.aceptadoEn.desc())
      .all();

    const grupos = new Map<string, RegistroConsentimiento>();
    for (const fila of filas) {
      const existente = grupos.get(fila.grupoId);
      const documento: DocumentoAceptado = {
        slug: fila.documento as SlugLegal,
        version: fila.version,
        hash: fila.hash,
      };
      if (existente) {
        existente.documentos.push(documento);
        continue;
      }
      grupos.set(fila.grupoId, {
        id: fila.grupoId,
        aceptadoEn:
          fila.aceptadoEn instanceof Date
            ? fila.aceptadoEn.toISOString()
            : new Date(String(fila.aceptadoEn)).toISOString(),
        origen: fila.origen,
        correo: fila.correo,
        reservaId: fila.reservaId,
        ip: fila.ip ?? "",
        navegador: fila.userAgent ?? "",
        documentos: [documento],
      });
    }
    return [...grupos.values()];
  } catch {
    return [...consentimientosEnMemoria];
  }
}
