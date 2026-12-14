#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/4402acfc32dde88455a1b7067fc55dfd09815fccf419ba6fe4ad398c5152781c/contract';
import endContract from '../../snapshots/4402acfc32dde88455a1b7067fc55dfd09815fccf419ba6fe4ad398c5152781c/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'accesorios',
        columns: [
          col('activo', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('nombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('precio', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('tipo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'bloqueos_pollera',
        columns: [
          col('creadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('fecha', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('polleraId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reservaId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'consentimientos',
        columns: [
          col('aceptadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('correo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('creadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('documento', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('grupoId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('hash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ip', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('origen', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reservaId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('version', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'correos_enviados',
        columns: [
          col('asunto', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('creadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('destinatario', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('error', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('estado', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reservaId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('tipo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'correos_enviados_tipo_check_a6d9ee46',
            sql`"tipo" IN ('RESERVA', 'CITA', 'DEVOLUCION')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'pollera_accesorios',
        columns: [
          col('accesorioId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('polleraId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'polleras',
        columns: [
          col('activa', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('color', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('creadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('descripcion', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('estilo', 'text', {
            notNull: true,
            default: lit('Lujo'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('imagenUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('nombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('precio', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('precioCombo', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('talla', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tecnica', 'text', {
            notNull: true,
            default: lit('Bordado a mano'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'reservas',
        columns: [
          col('actualizadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('avisoEnviadoEn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('clienteCorreo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('clienteNombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('clienteTelefono', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('correoEnviadoEn', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('creadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('depositoConfirmado', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('depositoMonto', 'numeric(10,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('estado', 'text', {
            notNull: true,
            default: lit('PENDIENTE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('fechaDevolucion', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('fechaEntrega', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('fechaPrueba', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('fechaReserva', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('horaPrueba', 'time', { codecRef: { codecId: 'pg/time-string@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('metodoPago', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('modalidad', 'text', {
            notNull: true,
            default: lit('POLLERA_SOLA'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('notas', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('polleraId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('usuarioId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'reservas_estado_check_2051dd15',
            sql`"estado" IN ('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'DEVUELTA')`,
          ),
          checkExpression(
            'reservas_metodoPago_check_74d118f4',
            sql`"metodoPago" IN ('YAPPY', 'TRANSFERENCIA')`,
          ),
          checkExpression(
            'reservas_modalidad_check_724834f5',
            sql`"modalidad" IN ('POLLERA_SOLA', 'POLLERA_CON_PRENDAS')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'usuarios',
        columns: [
          col('activo', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('correo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('creadoEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('nombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rol', 'text', {
            notNull: true,
            default: lit('EMPLEADO'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('telefono', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('usuarios_rol_check_66d29ec5', sql`"rol" IN ('DUENA', 'EMPLEADO')`),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'bloqueos_pollera',
        constraint: 'bloqueos_pollera_reservaId_key',
        columns: ['reservaId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'bloqueos_pollera',
        constraint: 'bloqueos_pollera_polleraId_fecha_key',
        columns: ['polleraId', 'fecha'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'pollera_accesorios',
        constraint: 'pollera_accesorios_polleraId_accesorioId_key',
        columns: ['polleraId', 'accesorioId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'usuarios',
        constraint: 'usuarios_telefono_key',
        columns: ['telefono'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'usuarios',
        constraint: 'usuarios_correo_key',
        columns: ['correo'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'bloqueos_pollera',
        index: 'bloqueos_pollera_polleraId_idx_5c7b9159',
        columns: ['polleraId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'consentimientos',
        index: 'consentimientos_correo_idx_cc59cb41',
        columns: ['correo'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'consentimientos',
        index: 'consentimientos_grupoId_idx_49e0b9e4',
        columns: ['grupoId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'consentimientos',
        index: 'consentimientos_reservaId_idx_178ec2fd',
        columns: ['reservaId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'correos_enviados',
        index: 'correos_enviados_reservaId_idx_178ec2fd',
        columns: ['reservaId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'pollera_accesorios',
        index: 'pollera_accesorios_accesorioId_idx_4336517b',
        columns: ['accesorioId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'pollera_accesorios',
        index: 'pollera_accesorios_polleraId_idx_5c7b9159',
        columns: ['polleraId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'reservas',
        index: 'reservas_polleraId_fechaReserva_idx_99e0956d',
        columns: ['polleraId', 'fechaReserva'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'reservas',
        index: 'reservas_polleraId_idx_5c7b9159',
        columns: ['polleraId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'reservas',
        index: 'reservas_usuarioId_idx_5f01c7d6',
        columns: ['usuarioId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'bloqueos_pollera',
        foreignKey: {
          name: 'bloqueos_pollera_polleraId_fkey',
          columns: ['polleraId'],
          references: { schema: 'public', table: 'polleras', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'bloqueos_pollera',
        foreignKey: {
          name: 'bloqueos_pollera_reservaId_fkey',
          columns: ['reservaId'],
          references: { schema: 'public', table: 'reservas', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'correos_enviados',
        foreignKey: {
          name: 'correos_enviados_reservaId_fkey',
          columns: ['reservaId'],
          references: { schema: 'public', table: 'reservas', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'pollera_accesorios',
        foreignKey: {
          name: 'pollera_accesorios_polleraId_fkey',
          columns: ['polleraId'],
          references: { schema: 'public', table: 'polleras', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'pollera_accesorios',
        foreignKey: {
          name: 'pollera_accesorios_accesorioId_fkey',
          columns: ['accesorioId'],
          references: { schema: 'public', table: 'accesorios', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'reservas',
        foreignKey: {
          name: 'reservas_polleraId_fkey',
          columns: ['polleraId'],
          references: { schema: 'public', table: 'polleras', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'reservas',
        foreignKey: {
          name: 'reservas_usuarioId_fkey',
          columns: ['usuarioId'],
          references: { schema: 'public', table: 'usuarios', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
