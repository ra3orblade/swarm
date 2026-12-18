/**
 * The dashboard's data grid (M11.16): Swarm's column API over fancy-grid.
 *
 * Views describe a table as `Column<Row>`s — a label, a width, the value to sort and filter by and
 * the cell to draw — and this turns them into a fancy-grid config. Sorting, filtering, resizing,
 * reordering, hiding, the per-grid saved layout and row virtualisation are fancy-grid's; what stays
 * here is the mapping and the dashboard's look.
 *
 * The in-house grid this replaces (M11.4) rendered a `<table>` and paged it, because every row was
 * real DOM; fancy-grid virtualises against the page scroll instead, so the pager is gone and a grid
 * is as tall as its rows. A user's saved layout under `swarm.grids` is read once, as the first view
 * of a grid that has none of its own yet.
 */

import { FancyGrid } from "@react-fancy-grid/core/grid";
import {
  Align,
  defineGrid,
  type GridConfig,
  type GridCtx,
  GridHeight,
  GridIcon,
  GridMenu,
  HeaderClick,
  Pin,
  PropertyKind,
  type PropertySpec,
  RowHeight,
  RowOpenTrigger,
  SourceKind,
} from "@react-fancy-grid/core/types";
import type { IconComponent, IconParam } from "@react-fancy-menus/core";
import { type ReactNode, useMemo } from "react";
import { initialView, savedLayout } from "../lib/gridLayout";
import { icon } from "../lib/icon";

/** One column: how to render a cell, and what value to sort and filter it by. */
export interface Column<Row> {
  key: string;
  label: string;
  /** Fixed width in px. Omit with `flex` to absorb the remaining space. */
  width?: number;
  /** Take the leftover width. */
  flex?: boolean;
  /** Right-align, for numbers. */
  num?: boolean;
  /** Extra class on the cell's content. */
  cls?: string;
  sortable?: boolean;
  filterable?: boolean;
  /** The value to sort and filter on. Omit for a column that is neither. */
  get?: (row: Row) => string | number | null | undefined;
  cell: (row: Row) => ReactNode;
}

/** A fixed, non-configurable edge column — a status dot on the left, row actions on the right. */
export interface EdgeColumn<Row> {
  width: number;
  cell: (row: Row) => ReactNode;
}

/** Everything a grid needs. `id` is the identity of the saved layout, so it must be stable. */
export interface DataGridProps<Row> {
  /** Stable identity for the saved layout. Changing it forgets the user's columns. */
  id: string;
  columns: Column<Row>[];
  rows: Row[];
  leading?: EdgeColumn<Row>;
  trailing?: EdgeColumn<Row>;
  rowKey: (row: Row) => string;
  onRowClick?: (row: Row) => void;
  /** Rendered when there are no rows at all, in place of the built-in line. */
  empty?: ReactNode;
  /** Grow up to this many rows, then scroll inside. Omit to grow with every row. */
  maxRows?: number;
}

/** Row and header heights, measured off the `<table>` grid this replaces (M11.4). */
const ROW_PX = 42;
const HEAD_PX = 38;
const FILTER_ROW_PX = 36;
const MIN_COLUMN_PX = 40;
const LEAD_KEY = "__lead";
const TRAIL_KEY = "__tools";

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

/** Empty values last, numbers by value, everything else as text with numbers in it read as such. */
function compare(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return collator.compare(String(a), String(b));
}

/**
 * A column's width. A flex column takes the leftover; in a grid with none, every column flexes by
 * its own width, which is how the `<table>` this replaces (fixed layout at 100%) filled its card —
 * without it a grid of narrow numeric columns stopped short and left a blank strip on the right.
 */
function widthOf<Row>(column: Column<Row>, fill: boolean) {
  if (column.flex) return { flex: 1, min: MIN_COLUMN_PX };
  const px = column.width ?? 100;
  return fill ? { default: px, flex: px, min: MIN_COLUMN_PX } : { default: px, min: MIN_COLUMN_PX };
}

function toProperty<Row>(column: Column<Row>, fill: boolean): PropertySpec<Row> {
  const get = column.get;
  return {
    key: column.key,
    name: column.label,
    kind: PropertyKind.Custom,
    getValue: (row: Row) => get?.(row) ?? null,
    width: widthOf(column, fill),
    ...(column.num ? { align: Align.Right } : {}),
    sort: get && column.sortable !== false ? {} : false,
    filter: get && column.filterable !== false ? {} : false,
    group: false,
    aggregates: false,
    compare,
    isEmpty: (value: unknown) => value == null || value === "",
    cell: {
      // One inline box per cell: fancy-grid lays a cell out as a flex row, and Swarm's cells are
      // inline runs — text, `<b>`, icons, badges — whose alignment rules expect a line box.
      render: (_value: unknown, row: Row) => (
        <span className={column.cls ? `gc ${column.cls}` : "gc"}>{column.cell(row)}</span>
      ),
      format: (value: unknown) => (value == null ? "" : String(value)),
    },
  };
}

function edge<Row>(key: string, pin: Pin, column: EdgeColumn<Row>): PropertySpec<Row> {
  return {
    key,
    name: "",
    kind: PropertyKind.Custom,
    pin,
    getValue: () => null,
    width: { default: column.width },
    cell: { render: (_value: unknown, row: Row) => column.cell(row) },
  };
}

/** A pixelarticons glyph from the generated subset, in fancy-menus' icon shape. */
function px(name: string): IconParam {
  const Glyph = ({ size }: { size?: number }) => icon(name, size ?? 14);
  return { icon: Glyph as unknown as IconComponent };
}

const NONE: IconParam = { icon: (() => null) as unknown as IconComponent };

/**
 * Every glyph fancy-grid draws, from the dashboard's pixel set. Property-kind icons are blank:
 * every Swarm column is a custom one, and the same glyph beside each name would say nothing.
 */
export const ICONS: Partial<Record<GridIcon, IconParam>> = {
  ...Object.fromEntries(
    Object.values(GridIcon)
      .filter(
        (role) => role.startsWith("kind.") || role.startsWith("view.") || role.startsWith("zoom"),
      )
      .map((role) => [role, NONE]),
  ),
  [GridIcon.Search]: px("magnifying-glass"),
  [GridIcon.Filter]: px("funnel"),
  [GridIcon.Sort]: px("sort-vertical"),
  [GridIcon.Group]: px("rows"),
  [GridIcon.Properties]: px("sliders"),
  [GridIcon.Settings]: px("gear"),
  [GridIcon.Add]: px("plus"),
  [GridIcon.Remove]: px("x"),
  [GridIcon.Delete]: px("trash"),
  [GridIcon.Duplicate]: px("copy"),
  [GridIcon.Open]: px("arrow-square-out"),
  [GridIcon.Hide]: px("eye-slash"),
  [GridIcon.Freeze]: px("push-pin"),
  [GridIcon.Calculate]: px("calculator"),
  [GridIcon.AlignLeft]: px("text-align-left"),
  [GridIcon.AlignCenter]: px("text-align-center"),
  [GridIcon.AlignRight]: px("text-align-right"),
  [GridIcon.SortAsc]: px("arrow-up"),
  [GridIcon.SortDesc]: px("arrow-down"),
  [GridIcon.HeaderTail]: px("sliders"),
  [GridIcon.HeaderMenu]: px("chevron-down"),
  [GridIcon.DragHandle]: px("drag-and-drop"),
  [GridIcon.Check]: px("check"),
  [GridIcon.Indeterminate]: px("minus"),
  [GridIcon.GroupExpanded]: px("chevron-down"),
  [GridIcon.GroupCollapsed]: px("chevron-right"),
  [GridIcon.Dropdown]: px("chevron-down"),
  [GridIcon.Previous]: px("chevron-left"),
  [GridIcon.Next]: px("chevron-right"),
  [GridIcon.File]: px("file-text"),
  [GridIcon.ExternalLink]: px("arrow-square-out"),
  [GridIcon.Rename]: px("pencil"),
  [GridIcon.Wrap]: px("text-wrap"),
  [GridIcon.IconOnly]: px("eye"),
};

/** Filtered to nothing says so; empty says what the view asked to say. */
function emptyState(empty: ReactNode | undefined) {
  return <Row,>(ctx: GridCtx<Row>) =>
    ctx.view.filter.rules.length > 0 ? "No rows match the filters." : (empty ?? "No rows.");
}

export function DataGrid<Row>({
  id,
  columns,
  rows,
  leading,
  trailing,
  rowKey,
  onRowClick,
  empty,
  maxRows,
}: DataGridProps<Row>) {
  const properties = useMemo(
    () => [
      ...(leading ? [edge(LEAD_KEY, Pin.Start, leading)] : []),
      ...columns.map((c) => toProperty(c, !columns.some((x) => x.flex))),
      ...(trailing ? [edge(TRAIL_KEY, Pin.End, trailing)] : []),
    ],
    [columns, leading, trailing],
  );

  // The first view is worked out once per grid: it only matters until fancy-grid stores its own.
  // biome-ignore lint/correctness/useExhaustiveDependencies: columns only seed the first view
  const initial = useMemo(
    () =>
      initialView(
        savedLayout(id),
        columns.map((c) => c.key),
      ),
    [id],
  );

  const config: GridConfig<Row> = useMemo(
    () =>
      defineGrid<Row>({
        id: `swarm-${id}`,
        properties,
        source: { kind: SourceKind.Memory, records: rows, getId: rowKey, readonly: true },
        views: { initial: [initial], storage: { key: `swarm.grid.${id}` } },
        features: {
          views: false,
          search: false,
          grouping: false,
          aggregates: false,
          editing: false,
          inlineCreate: false,
          rowSelection: false,
          rowReorder: false,
          cellNavigation: false,
          rangeSelection: false,
          clipboard: false,
          frozen: false,
          rowHeight: false,
          sorting: { multi: false, headerClick: HeaderClick.Sort },
          filtering: { nested: false },
          filterRow: { visible: false },
          columnResize: true,
          columnReorder: true,
          columnVisibility: true,
          rowOpen: onRowClick ? { trigger: RowOpenTrigger.RowClick } : false,
          interactiveContent: true,
        },
        chrome: {
          toolbar: false,
          filterBar: false,
          selectionBar: false,
          height: GridHeight.Auto,
          ...(maxRows ? { maxHeight: HEAD_PX + maxRows * ROW_PX } : {}),
          emptyState: emptyState(empty),
          metrics: {
            rowHeights: { [RowHeight.Short]: ROW_PX },
            headerHeight: HEAD_PX,
            filterRowHeight: FILTER_ROW_PX,
            ...(trailing ? { tailWidth: trailing.width } : {}),
          },
        },
        menus: { [GridMenu.RowContext]: false },
        icons: ICONS,
        // The old grid called them columns, and so does every other surface of the dashboard.
        locale: { properties: "Columns" },
        ...(onRowClick ? { lifecycle: { onRecordOpen: (row: Row) => onRowClick(row) } } : {}),
      }),
    [id, properties, rows, rowKey, initial, onRowClick, empty, maxRows, trailing],
  );

  return (
    <div className="card grid" data-tid={id}>
      <FancyGrid config={config} />
    </div>
  );
}
