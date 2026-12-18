/**
 * The dashboard's small read-only tables (M11.17), on fancy-grid's static preset.
 *
 * These were plain `<table>`s with the `mini` class: a handful of rows inside a panel, no sorting, filtering or
 * column menus. They keep that shape here: `presets.staticTable` turns off the toolbar, the column
 * menus, selection and navigation, rows are as tall as the table needs, and text stays selectable.
 * A column's share of the width is the percentage its `<col>` used to carry, now a flex weight.
 * The look (header band, no row rules, a 14px gutter) is `.mini-grid` in dashboard.css.
 */

import { FancyGrid, presets } from "@react-fancy-grid/core/grid";
import {
  Align,
  defineGrid,
  type GridConfig,
  PropertyKind,
  type PropertySpec,
  RowHeight,
  RowOpenTrigger,
  SourceKind,
} from "@react-fancy-grid/core/types";
import { type ReactNode, useMemo } from "react";
import { ICONS } from "./DataGrid";

export interface MiniColumn<Row> {
  key: string;
  label: string;
  /** Share of the table's width: the percentage the old `<col>` carried. */
  weight: number;
  /** Right-aligned and dim, for counts. */
  num?: boolean;
  /** Extra class on the cell's content (`path`, `dim`, …). */
  cls?: string;
  /** Tooltip for the cell, for values the column may clip. */
  title?: (row: Row) => string | undefined;
  cell: (row: Row) => ReactNode;
}

export interface MiniTableProps<Row> {
  /** Stable name, for tests and probes (`data-tid`). */
  id: string;
  columns: MiniColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  onRowClick?: (row: Row) => void;
  /** Row height: 32 for text, 34 with badges, 36 with buttons, as the `<table>` rows measured. */
  rowPx?: number;
}

const HEAD_PX = 30;

function toProperty<Row>(column: MiniColumn<Row>, first: boolean): PropertySpec<Row> {
  const cls = ["gc", first ? "lead" : "", column.num ? "mnum" : "", column.cls ?? ""]
    .filter(Boolean)
    .join(" ");
  return {
    key: column.key,
    name: column.label,
    kind: PropertyKind.Custom,
    getValue: () => null,
    width: { default: 0, flex: column.weight, min: 32 },
    ...(column.num ? { align: Align.Right } : {}),
    sort: false,
    filter: false,
    group: false,
    aggregates: false,
    cell: {
      render: (_value: unknown, row: Row) => (
        <span className={cls} title={column.title?.(row)}>
          {column.cell(row)}
        </span>
      ),
    },
  };
}

export function MiniTable<Row>({
  id,
  columns,
  rows,
  rowKey,
  onRowClick,
  rowPx = 32,
}: MiniTableProps<Row>) {
  const config: GridConfig<Row> = useMemo(
    () =>
      defineGrid<Row>({
        id: `swarm-mini-${id}`,
        properties: columns.map((c, i) => toProperty(c, i === 0)),
        source: { kind: SourceKind.Memory, records: rows, getId: rowKey, readonly: true },
        ...presets.staticTable({
          features: {
            interactiveContent: true,
            rowOpen: onRowClick ? { trigger: RowOpenTrigger.RowClick } : false,
          },
          chrome: {
            metrics: { rowHeights: { [RowHeight.Short]: rowPx }, headerHeight: HEAD_PX },
          },
        }),
        icons: ICONS,
        ...(onRowClick ? { lifecycle: { onRecordOpen: (row: Row) => onRowClick(row) } } : {}),
      }),
    [id, columns, rows, rowKey, onRowClick, rowPx],
  );

  return (
    <div className={onRowClick ? "mini-grid clickable" : "mini-grid"} data-tid={id}>
      <FancyGrid config={config} />
    </div>
  );
}
