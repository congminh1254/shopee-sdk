import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { parseSchemaFile } from "../../generator/schema-parser.js";
import { InputSchema } from "../../generator/schema-validation.js";
import { applySpecOverrides, SPEC_OVERRIDES } from "../../generator/spec-overrides.js";
import { NormalizedParam } from "../../generator/types.js";

const schemasDir = path.join(process.cwd(), "schemas");
const parse = (apiName: string) => parseSchemaFile(path.join(schemasDir, `${apiName}.json`));

function field(params: NormalizedParam[], fieldPath: string): NormalizedParam {
  let current: NormalizedParam | undefined;
  let level = params;
  for (const name of fieldPath.split(".")) {
    current = level.find((param) => param.name === name);
    if (!current) throw new Error(`missing field ${fieldPath}`);
    level = current.children ?? [];
  }
  return current!;
}

describe("spec overrides", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(Object.keys(SPEC_OVERRIDES))("matches the fields of %s", (apiName) => {
    const schema = JSON.parse(
      fs.readFileSync(path.join(schemasDir, `${apiName}.json`), "utf8")
    ) as InputSchema;
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});

    applySpecOverrides(apiName, schema);

    expect(warn).not.toHaveBeenCalled();
  });

  it.each([
    ["v2.ads.create_manual_product_ads", "response", "any[]"],
    ["v2.ads.edit_manual_product_ads", "response", "any[]"],
    ["v2.ads.get_product_campaign_daily_performance", "response", "any[]"],
    ["v2.ads.get_product_campaign_hourly_performance", "response", "any[]"],
    ["v2.ams.batch_add_products_to_open_campaign", "response", "any"],
    ["v2.ams.get_conversion_report", "response.list.items.price", "number"],
    ["v2.ams.get_conversion_report", "response.list.items.purchase_value", "number"],
    ["v2.ams.get_open_campaign_batch_task_result", "response.progress_rate", "number"],
    ["v2.ams.get_validation_report", "response.list.items.price", "number"],
    ["v2.ams.get_validation_report", "response.list.items.purchase_value", "number"],
    ["v2.product.reply_comment", "warning", "string[]"],
  ])("types the response field of %s %s as %s", (apiName, fieldPath, type) => {
    expect(field(parse(apiName).responseParams, fieldPath).type).toBe(type);
  });

  it.each([
    ["v2.first_mile.get_courier_delivery_tracking_number_list", "page_size", "number"],
    ["v2.global_product.get_global_item_info", "global_item_id_list", "number[]"],
    ["v2.global_product.get_size_chart_detail", "language", "string"],
    ["v2.public.get_access_token", "shop_id", "number"],
  ])("types the request field of %s %s as %s", (apiName, fieldPath, type) => {
    expect(field(parse(apiName).requestParams, fieldPath).type).toBe(type);
  });

  it("does not mistake product_delist for a list", () => {
    const { responseParams } = parse("v2.product.get_product_lock_info");

    expect(field(responseParams, "response.product_delist").type).toBe("any");
  });

  it("types unsigned integer fields as numbers", () => {
    expect(field(parse("v2.product.get_item_quality").requestParams, "item_id").type).toBe(
      "number"
    );
  });

  it("keeps converting the download_fbs_invoices timestamp", () => {
    expect(parse("v2.order.download_fbs_invoices").timestampPaths).toContain("timestamp");
  });

  it.each(["v2.top_picks.add_top_picks", "v2.top_picks.update_top_picks"])(
    "nests the %s response in collection_list",
    (apiName) => {
      const response = field(parse(apiName).responseParams, "response");

      expect(response.children!.map((child) => child.name)).toEqual(["collection_list"]);
      expect(response.children![0].type).toBe("any[]");
      expect(response.children![0].children!.map((child) => child.name)).toEqual(
        expect.arrayContaining(["is_activated", "item_list", "top_picks_id", "name"])
      );
    }
  );

  it.each([
    ["v2.order.generate_fbs_invoices", "batch_download.cnpj"],
    ["v2.public.get_access_token", "partner_id"],
  ])("requires the request field of %s %s", (apiName, fieldPath) => {
    expect(field(parse(apiName).requestParams, fieldPath).optional).toBe(false);
  });

  it("moves the batch_get_new_ordersn_from_old_ordersn lists into response", () => {
    const { responseParams } = parse("v2.order.batch_get_new_ordersn_from_old_ordersn");

    expect(responseParams.map((param) => param.name)).toEqual(["response"]);
    expect(field(responseParams, "response").children!.map((child) => child.name)).toEqual([
      "success_list",
      "fail_list",
    ]);
  });

  it("does not move a field that is already nested", () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    const schema: InputSchema = {
      method: 1,
      params: {
        response_params: [
          { name: "response", type: "object", children: [{ name: "items", type: "object[]" }] },
        ],
      },
    };
    const expected = structuredClone(schema);

    applySpecOverrides("v2.test.endpoint", schema, [
      { side: "response", path: "items", moveInto: "response", reason: "test" },
    ]);

    expect(schema).toEqual(expected);
    expect(warn).not.toHaveBeenCalled();
  });

  it("does not wrap a response that already has the array", () => {
    const schema: InputSchema = {
      method: 1,
      params: {
        response_params: [
          { name: "response", type: "object", children: [{ name: "items", type: "object[]" }] },
        ],
      },
    };
    const expected = structuredClone(schema);

    applySpecOverrides("v2.test.endpoint", schema, [
      { side: "response", path: "response", wrapChildrenIn: "items", reason: "test" },
    ]);

    expect(schema).toEqual(expected);
  });

  it("warns instead of failing when the field no longer exists", () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});

    applySpecOverrides("v2.test.endpoint", { method: 1 }, [
      { side: "request", path: "gone", type: "string", reason: "test" },
    ]);

    expect(warn).toHaveBeenCalledWith(expect.stringContaining('"gone" matches nothing'));
  });
});
