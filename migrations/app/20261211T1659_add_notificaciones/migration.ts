#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/4402acfc32dde88455a1b7067fc55dfd09815fccf419ba6fe4ad398c5152781c/contract';
import startContract from '../../snapshots/4402acfc32dde88455a1b7067fc55dfd09815fccf419ba6fe4ad398c5152781c/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/5f21a0dcec3e8679a3b03800626e2ee100c48d6b6cf843b0cc3005cb691b23d2/contract';
import endContract from '../../snapshots/5f21a0dcec3e8679a3b03800626e2ee100c48d6b6cf843b0cc3005cb691b23d2/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'notificaciones',
        columns: [
          col('clienteNombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('correo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('creadaEn', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('fechaReserva', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('leida', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('mensaje', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('origen', 'text', {
            notNull: true,
            default: lit('correo'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('polleraNombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('reservaId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('tipo', 'text', {
            notNull: true,
            default: lit('CONFIRMACION'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'reservas',
        column: col('confirmacionCorreoEn', 'timestamptz(3)', {
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.createIndex({
        schema: 'public',
        table: 'notificaciones',
        index: 'notificaciones_creadaEn_idx_34344b7f',
        columns: ['creadaEn'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'notificaciones',
        index: 'notificaciones_reservaId_idx_178ec2fd',
        columns: ['reservaId'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
