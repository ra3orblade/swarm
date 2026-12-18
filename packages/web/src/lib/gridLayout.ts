/**
 * The layout the in-house grid (M11.4) remembered, carried over to fancy-grid (M11.16).
 *
 * The old grid kept one record per table under `swarm.grids` (zustand `persist`): sort, widths,
 * hidden columns, order, per-column filter text and whether the filter row was open. fancy-grid
 * keeps view state of its own, so a grid that has none yet starts from this instead of from the
 * defaults, and nobody loses the columns they set up. Pure apart from `savedLayout`'s one read.
 */
import {
  FilterCondition,
  FilterOperator,
  SortDirection,
  type ViewInit,
} from "@react-fancy-grid/core/types";

/** The layout the in-house grid saved under `swarm.grids` (zustand `persist`), if any. */
export interface LegacyLayout {
  sort?: { key: string; dir: "asc" | "desc" } | null;
  widths?: Record<string, number>;
  hidden?: string[];
  order?: string[];
  filters?: Record<string, string>;
  showFilters?: boolean;
}

const VIEW_ID = "table";

/**
 * The grid's first view: the user's old layout when there is one, otherwise the defaults.
 * fancy-grid uses it only while nothing is stored under the grid's own key.
 */
export function initialView(layout: LegacyLayout | undefined, keys: string[]): ViewInit {
  const view: ViewInit = { id: VIEW_ID, name: "Table" };
  if (!layout) return view;
  const order = [...(layout.order ?? []).filter((k) => keys.includes(k))];
  for (const key of keys) if (!order.includes(key)) order.push(key);
  const hidden = new Set(layout.hidden ?? []);
  view.properties = order.map((key) => {
    const width = layout.widths?.[key];
    return { key, visible: !hidden.has(key), ...(width ? { width } : {}) };
  });
  if (layout.sort) {
    view.sorts = [
      {
        id: "sort",
        key: layout.sort.key,
        direction: layout.sort.dir === "desc" ? SortDirection.Desc : SortDirection.Asc,
      },
    ];
  }
  const filters = Object.entries(layout.filters ?? {}).filter(
    ([key, value]) => keys.includes(key) && value.trim() !== "",
  );
  if (filters.length > 0) {
    view.filter = {
      id: "filter",
      operator: FilterOperator.And,
      rules: filters.map(([key, value]) => ({
        id: `filter-${key}`,
        key,
        condition: FilterCondition.Contains,
        value,
      })),
    };
  }
  if (layout.showFilters) view.filterRow = true;
  return view;
}

export function savedLayout(id: string): LegacyLayout | undefined {
  try {
    const raw = localStorage.getItem("swarm.grids");
    if (!raw) return undefined;
    return (JSON.parse(raw) as { state?: { tables?: Record<string, LegacyLayout> } }).state
      ?.tables?.[id];
  } catch {
    return undefined;
  }
}
