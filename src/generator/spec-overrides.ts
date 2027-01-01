import { InputSchema } from "./schema-validation.js";
import { SpecFieldNode } from "./types.js";

type Side = "request" | "response";

export type SpecOverride =
  /** Replace the declared type of the field at `path`. */
  | { side: Side; path: string; type: string; reason: string }
  /** Move the children of the object at `path` into a new array field called `wrapChildrenIn`. */
  | { side: Side; path: string; wrapChildrenIn: string; reason: string };

/**
 * Corrections for endpoints whose published field types are contradicted by Shopee's own
 * documentation (sample payloads, field samples or descriptions).
 *
 * Only add an entry with such evidence, and record it in `reason`. When Shopee's types merely
 * changed, accept the new types and update the handwritten tests instead. Files in `schemas/`
 * stay exactly as Shopee publishes them. An override is a no-op once Shopee fixes the field.
 */
export const SPEC_OVERRIDES: Record<string, SpecOverride[]> = {
  "v2.ads.create_manual_product_ads": [
    { side: "response", path: "response", type: "object[]", reason: "sample is an array" },
  ],
  "v2.ads.edit_manual_product_ads": [
    { side: "response", path: "response", type: "object[]", reason: "sample is an array" },
  ],
  "v2.ads.get_product_campaign_daily_performance": [
    { side: "response", path: "response", type: "object[]", reason: "sample is an array" },
  ],
  "v2.ads.get_product_campaign_hourly_performance": [
    { side: "response", path: "response", type: "object[]", reason: "sample is an array" },
  ],
  "v2.ams.batch_add_products_to_open_campaign": [
    {
      side: "response",
      path: "response",
      type: "object",
      reason: "sample is an object holding success_list",
    },
  ],
  "v2.ams.get_conversion_report": [
    {
      side: "response",
      path: "response.list.items.price",
      type: "int64",
      reason: "sample is the number 9090",
    },
    {
      side: "response",
      path: "response.list.items.purchase_value",
      type: "int64",
      reason: "sample is the number 9099",
    },
  ],
  "v2.ams.get_open_campaign_batch_task_result": [
    {
      side: "response",
      path: "response.progress_rate",
      type: "int32",
      reason: "sample is the number 80",
    },
  ],
  "v2.ams.get_validation_report": [
    {
      side: "response",
      path: "response.list.items.price",
      type: "int64",
      reason: "sample is the number 90",
    },
    {
      side: "response",
      path: "response.list.items.purchase_value",
      type: "int64",
      reason: "sample is the number 9099",
    },
  ],
  "v2.first_mile.get_courier_delivery_tracking_number_list": [
    {
      side: "request",
      path: "page_size",
      type: "int64",
      reason: "described as an integer value; sample is the number 10",
    },
  ],
  "v2.global_product.get_global_item_info": [
    {
      side: "request",
      path: "global_item_id_list",
      type: "int64[]",
      reason: "the same IDs are numbers in this endpoint's response",
    },
  ],
  "v2.global_product.get_size_chart_detail": [
    {
      side: "request",
      path: "language",
      type: "string",
      reason: 'takes one language; field sample is "en"',
    },
  ],
  "v2.order.download_fbs_invoices": [
    {
      side: "response",
      path: "timestamp",
      type: "timestamp",
      reason: "field sample is the Unix timestamp 1610000000",
    },
  ],
  "v2.product.reply_comment": [
    {
      side: "response",
      path: "warning",
      type: "string[]",
      reason: 'field sample is ["14609238"]',
    },
  ],
  "v2.public.get_access_token": [
    {
      side: "request",
      path: "shop_id",
      type: "int64",
      reason: "refresh_access_token declares and samples the same ID as a number",
    },
  ],
  "v2.top_picks.add_top_picks": [
    {
      side: "response",
      path: "response",
      wrapChildrenIn: "collection_list",
      reason: "sample nests these fields in a collection_list array",
    },
  ],
  "v2.top_picks.update_top_picks": [
    {
      side: "response",
      path: "response",
      wrapChildrenIn: "collection_list",
      reason: "sample nests these fields in a collection_list array",
    },
  ],
};

function findField(fields: SpecFieldNode[], path: string): SpecFieldNode | undefined {
  const [name, ...rest] = path.split(".");
  const field = fields.find((candidate) => candidate.name?.trim() === name);
  if (!field || rest.length === 0) return field;
  return findField(field.children ?? [], rest.join("."));
}

/** Apply the corrections recorded for an endpoint to its parsed schema, in place. */
export function applySpecOverrides(
  apiName: string,
  schema: InputSchema,
  overrides: SpecOverride[] = SPEC_OVERRIDES[apiName] ?? []
): void {
  for (const override of overrides) {
    const field = findField(schema.params?.[`${override.side}_params`] ?? [], override.path);
    if (!field) {
      // Shopee dropped or moved the field: surface it without blocking the schema update.
      // eslint-disable-next-line no-console
      console.warn(
        `[Generator Warning] Spec override for ${apiName} ${override.side} field "${override.path}" matches nothing; review src/generator/spec-overrides.ts`
      );
      continue;
    }
    if ("type" in override) {
      field.type = override.type;
    } else if (!field.children?.some((child) => child.name?.trim() === override.wrapChildrenIn)) {
      field.children = [
        { name: override.wrapChildrenIn, type: "object[]", children: field.children },
      ];
    }
  }
}
