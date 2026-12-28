import { asSchema, jsonSchema, tool } from "ai";
import { z } from "zod";

const columnSchema = z.object({
  key: z.string(),
  label: z.string(),
  type: z.enum(["text", "number", "badge", "url"]).optional().default("text"),
});

const rowSchema = z.record(
  z.string(),
  z.union([z.string(), z.number(), z.null()])
);

const checklistItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  checked: z.boolean().default(false),
  description: z.string().optional(),
});

const statSchema = z.object({
  label: z.string(),
  value: z.union([z.string(), z.number()]),
  unit: z.string().optional(),
  change: z.string().optional(),
  trend: z.enum(["up", "down", "neutral"]).optional(),
  icon: z.string().optional(),
});

const timelineItemSchema = z.object({
  date: z.string(),
  title: z.string(),
  description: z.string().optional(),
  status: z
    .enum(["completed", "current", "upcoming"])
    .optional()
    .default("upcoming"),
});

const comparisonRowSchema = z.object({
  feature: z.string(),
  values: z.array(z.union([z.string(), z.boolean(), z.number()])),
});

/** One shape per component type. Every tool call is validated against this. */
export const renderUISchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("table"),
    title: z.string().describe("Table title"),
    description: z.string().optional().describe("Optional description"),
    columns: z.array(columnSchema).describe("Column definitions"),
    rows: z
      .array(rowSchema)
      .describe("Data rows as objects keyed by column key"),
  }),
  z.object({
    type: z.literal("checklist"),
    title: z.string().describe("Checklist title"),
    description: z.string().optional(),
    items: z.array(checklistItemSchema),
  }),
  z.object({
    type: z.literal("stats"),
    title: z.string().describe("Stats section title"),
    description: z.string().optional(),
    items: z.array(statSchema),
  }),
  z.object({
    type: z.literal("timeline"),
    title: z.string().describe("Timeline title"),
    description: z.string().optional(),
    items: z.array(timelineItemSchema),
  }),
  z.object({
    type: z.literal("comparison"),
    title: z.string().describe("Comparison title"),
    description: z.string().optional(),
    columns: z.array(z.string()).describe("Column headers (option names)"),
    rows: z.array(comparisonRowSchema).describe("Feature rows"),
  }),
]);

type RenderUIInput = z.infer<typeof renderUISchema>;

/**
 * What the model providers see. Google rejects a tool whose parameters are not a plain object
 * (a union has no `type: "object"` at the root) and then every request fails, with or without a
 * tool call. So the providers get one object with all fields, and renderUISchema validates the call.
 */
const providerSchema = z.object({
  type: z.enum(["table", "checklist", "stats", "timeline", "comparison"]),
  title: z.string(),
  description: z.string().optional(),
  columns: z
    .array(
      z.object({
        key: z.string().optional(),
        label: z.string(),
        type: z.enum(["text", "number", "badge", "url"]).optional(),
      })
    )
    .optional()
    .describe("table and comparison only: one entry per column"),
  rows: z
    .array(
      z.object({
        feature: z.string().optional().describe("comparison only"),
        values: z
          .array(z.string())
          .describe("One cell per column, in column order"),
      })
    )
    .optional()
    .describe("table and comparison only"),
  items: z
    .array(
      z.object({
        id: z.string().optional().describe("checklist"),
        label: z.string().optional().describe("checklist and stats"),
        checked: z.boolean().optional().describe("checklist"),
        value: z.string().optional().describe("stats"),
        unit: z.string().optional().describe("stats"),
        change: z.string().optional().describe("stats"),
        trend: z.enum(["up", "down", "neutral"]).optional().describe("stats"),
        date: z.string().optional().describe("timeline"),
        title: z.string().optional().describe("timeline"),
        description: z.string().optional(),
        status: z
          .enum(["completed", "current", "upcoming"])
          .optional()
          .describe("timeline"),
      })
    )
    .optional()
    .describe("checklist, stats and timeline only"),
});

/** Turns the flat provider shape into the component shape. Input already in component shape passes through. */
export function toComponent(input: unknown): unknown {
  const flat = providerSchema.safeParse(input);
  if (!flat.success) {
    return input;
  }
  const {
    type,
    title,
    description,
    columns = [],
    rows = [],
    items = [],
  } = flat.data;
  const base = { type, title, description };
  if (type === "table") {
    const cols = columns.map((c, i) => ({ ...c, key: c.key || `c${i}` }));
    return {
      ...base,
      columns: cols,
      rows: rows.map((r) =>
        Object.fromEntries(cols.map((c, i) => [c.key, r.values[i] ?? null]))
      ),
    };
  }
  if (type === "comparison") {
    return {
      ...base,
      columns: columns.map((c) => c.label),
      rows: rows.map((r) => ({ feature: r.feature ?? "", values: r.values })),
    };
  }
  if (type === "checklist") {
    return {
      ...base,
      items: items.map((item, i) => ({
        ...item,
        id: item.id || String(i + 1),
      })),
    };
  }
  return { ...base, items };
}

export const inputSchema = jsonSchema<RenderUIInput>(
  () => asSchema(providerSchema).jsonSchema,
  {
    validate: (value) => {
      const direct = renderUISchema.safeParse(value);
      const parsed = direct.success
        ? direct
        : renderUISchema.safeParse(toComponent(value));
      return parsed.success
        ? { success: true, value: parsed.data }
        : { success: false, error: parsed.error };
    },
  }
);

export const renderUITool = tool({
  description: `Render interactive UI components inline in chat. Use this to present structured data as rich interactive components instead of plain text lists or tables.

Available component types:
- table: Sortable data table for any structured data (spreadsheet-style)
- checklist: Interactive to-do/task list users can check off
- stats: KPI/metric cards showing numbers, percentages, or values with optional trends
- timeline: Chronological sequence of events or steps
- comparison: Side-by-side feature/product/option comparison grid

Use these when the data would be clearer or more useful as an interactive visual component than as text. Examples: comparing product specs → comparison, showing project tasks → checklist, displaying performance metrics → stats, showing a project roadmap → timeline, presenting data with multiple columns → table.`,
  inputSchema,
  execute: async (input) => ({ success: true, component: input }),
});
