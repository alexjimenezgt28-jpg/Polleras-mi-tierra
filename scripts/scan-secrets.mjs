#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

// Escaneo básico de secretos sobre los archivos versionados. No sustituye a una
// herramienta completa como gitleaks, pero frena llaves evidentes y el .env en CI.
const patrones = [
  { nombre: "Clave privada", regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { nombre: "AWS Access Key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { nombre: "GitHub token", regex: /\bgh[pousr]_[A-Za-z0-9]{36,}\b/ },
  { nombre: "GitHub PAT", regex: /\bgithub_pat_[A-Za-z0-9_]{50,}\b/ },
  { nombre: "Slack token", regex: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { nombre: "Google API key", regex: /\bAIza[0-9A-Za-z\-_]{35}\b/ },
  { nombre: "Stripe secret", regex: /\bsk_live_[0-9A-Za-z]{20,}\b/ },
  { nombre: "Resend key", regex: /\bre_[0-9A-Za-z]{20,}\b/ },
];

// Lockfiles y binarios generan ruido o falsos positivos: se omiten.
const archivosIgnorados = new Set([
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
]);
const extensionesIgnoradas =
  /\.(png|jpe?g|gif|webp|ico|pdf|pptx|woff2?|ttf|eot|zip|gz|svg)$/i;

function archivosVersionados() {
  const salida = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" });
  return salida.split("\0").filter(Boolean);
}

function esEscaneable(ruta) {
  if (archivosIgnorados.has(ruta)) return false;
  if (extensionesIgnoradas.test(ruta)) return false;
  // Evita que el propio escáner se marque a sí mismo.
  if (ruta === "scripts/scan-secrets.mjs") return false;
  return true;
}

let hallazgos = 0;

for (const ruta of archivosVersionados()) {
  if (!esEscaneable(ruta)) continue;

  // El .env nunca debe estar versionado, aunque cambie el .gitignore.
  if (/^\.env($|\.)/.test(ruta) && ruta !== ".env.example") {
    console.error(`[secretos] Archivo de entorno versionado: ${ruta}`);
    hallazgos += 1;
    continue;
  }

  let contenido;
  try {
    contenido = readFileSync(ruta, "utf8");
  } catch {
    continue;
  }

  contenido.split(/\r?\n/).forEach((linea, indice) => {
    for (const { nombre, regex } of patrones) {
      if (regex.test(linea)) {
        console.error(`[secretos] ${nombre} en ${ruta}:${indice + 1}`);
        hallazgos += 1;
      }
    }
  });
}

if (hallazgos > 0) {
  console.error(
    `\nSe encontraron ${hallazgos} posible(s) secreto(s). No los versiones.`,
  );
  process.exit(1);
}

console.log("Escaneo de secretos: sin hallazgos.");
