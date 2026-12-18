import { describe, expect, test } from "bun:test";
import { FilterCondition, FilterOperator, SortDirection } from "@react-fancy-grid/core/types";
import { initialView } from "./gridLayout";

const KEYS = ["project", "session", "branch", "cost"];

describe("initialView", () => {
  test("no saved layout gives the default view", () => {
    expect(initialView(undefined, KEYS)).toEqual({ id: "table", name: "Table" });
  });

  test("carries order, widths and hidden columns, dropping keys that no longer exist", () => {
    const view = initialView(
      {
        order: ["cost", "gone", "session"],
        widths: { session: 300, gone: 50 },
        hidden: ["branch"],
      },
      KEYS,
    );
    expect(view.properties).toEqual([
      { key: "cost", visible: true },
      { key: "session", visible: true, width: 300 },
      { key: "project", visible: true },
      { key: "branch", visible: false },
    ]);
  });

  test("carries the sort", () => {
    const view = initialView({ sort: { key: "cost", dir: "desc" } }, KEYS);
    expect(view.sorts).toEqual([{ id: "sort", key: "cost", direction: SortDirection.Desc }]);
    expect(initialView({ sort: null }, KEYS).sorts).toBeUndefined();
  });

  test("turns filter text into contains rules, skipping blanks and unknown columns", () => {
    const view = initialView(
      { filters: { branch: "main", session: "  ", gone: "x" }, showFilters: true },
      KEYS,
    );
    expect(view.filter).toEqual({
      id: "filter",
      operator: FilterOperator.And,
      rules: [
        { id: "filter-branch", key: "branch", condition: FilterCondition.Contains, value: "main" },
      ],
    });
    expect(view.filterRow).toBe(true);
  });
});
