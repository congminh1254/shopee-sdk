import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { ShopeeFetch } from "../../fetch.js";
import { ShopeeConfig } from "../../sdk.js";
import { ShopeeRegion } from "../../schemas/region.js";
import { FbsManager } from "../../managers/fbs.manager.js";

const mockFetch = jest.fn() as unknown as jest.MockedFunction<typeof ShopeeFetch.fetch>;
ShopeeFetch.fetch = mockFetch;

describe("FbsManager (Generated Tests)", () => {
  let manager: FbsManager;
  let mockConfig: ShopeeConfig;

  beforeEach(() => {
    jest.clearAllMocks();
    mockConfig = {
      partner_id: 12345,
      partner_key: "test_partner_key",
      shop_id: 67890,
      region: ShopeeRegion.GLOBAL,
      base_url: "https://partner.test-stable.shopeemobile.com/api/v2",
    };
    manager = new FbsManager(mockConfig);
  });

  describe("cancelInboundRequest", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
        inbound_request_id: "FBSINID2026110500008",
      };
      const exampleResponse = {
        inbound_request_id: "FBSINID2026110500008",
        cancel_status: "CANCELLED",
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.cancelInboundRequest(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/cancel_inbound_request", {
        method: "POST",
        auth: true,
        body: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("createInboundRequest", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
        warehouse_id: "IDE",
        client_request_id: "fbs-id-inbound-20261112-001",
        sku_list: [
          {
            warehouse_sku_id: "2303875510_260002185217",
            request_qty: 1,
            vas_list: [
              {
                vas_type: "LABELING",
                bundle_component_qty: 2,
                vas_remark: "FBS inbound request",
              },
            ],
            product_declared_price: 10.5,
            cn_export_declared_price: 10.5,
          },
        ],
        allow_delisted_sku: false,
        local_shipping: {
          shipping_method: "DROPOFF",
          dropoff_info: {
            request_inbound_time: 1794535200,
          },
          pickup_info: {
            request_pickup_time: 1795971600,
            pickup_address_id: "PAG9R8N5UV6060",
          },
          carton_list: [
            {
              length: 30,
              width: 20,
              height: 10,
              weight: 1,
              sku_list: [
                {
                  warehouse_sku_id: "2303875510_260002185217",
                  qty: 1,
                },
              ],
            },
          ],
        },
        cb_shipping: {
          cb_shipping_method: "SELF",
          shipping_channel_id: 1001,
        },
      };
      const exampleResponse = {
        client_request_id: "fbs-id-inbound-20261112-001",
        inbound_request_id: "FBSINID2026111100001",
        failed_sku_list: [
          {
            warehouse_sku_id: "2444877518_1017043170",
            error_list: [
              {
                error: "sku_not_available",
                message:
                  "The warehouse_sku_id does not exist, is not mapped to a product of this shop, or cannot be sent to FBS.",
              },
            ],
          },
        ],
        min_inbound_time: 1795140000,
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.createInboundRequest(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/create_inbound_request", {
        method: "POST",
        auth: true,
        body: exampleRequest,
        timestampPaths: ["response.min_inbound_time"],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getInboundCandidateSkuList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
        warehouse_id: "IDE",
        warehouse_sku_id_list: ["2303875510_260002185217"],
        page_no: 1,
        page_size: 20,
      };
      const exampleResponse = {
        total_count: 1,
        page_no: 1,
        item_list: [
          {
            warehouse_item_id: "2303875510",
            item_name: "do modify test product 2602111050/1770783659",
            model_list: [
              {
                warehouse_sku_id: "2303875510_260002185217",
                model_name: "color0,size1",
                shop_sku_list: [
                  {
                    shop_sku_id: "2303875511_310002182758",
                    shop_item_id: 2303875511,
                    shop_model_id: 310002182758,
                  },
                ],
                selling_type: "PCS",
                is_available: true,
                unavailable_reason_list: ["test_string"],
                default_vas_list: [
                  {
                    vas_type: "LABELING",
                    bundle_component_qty: 2,
                    vas_remark: "FBS inbound request",
                  },
                ],
              },
            ],
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getInboundCandidateSkuList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/get_inbound_candidate_sku_list", {
        method: "GET",
        auth: true,
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getInboundCreationRules", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
        warehouse_id: "IDE",
      };
      const exampleResponse = {
        warehouse_id: "IDE",
        seller_type: "LOCAL",
        general_rules: {
          can_create: true,
          block_reason: "test_string",
          request_limit: {
            max_sku_count: 3000,
            min_sku_count: 1,
            min_total_qty: 1,
            max_total_qty: 99999,
          },
          supported_vas_list: [
            {
              vas_type: "LABELING",
              required_fields: ["test_string"],
            },
          ],
        },
        local_rules: {
          dropoff_rules: {
            carton_required: true,
            carton_constraints: {
              length_unit: "cm",
              weight_unit: "kg",
              dimensions_required: true,
              weight_required: true,
              item_declaration_required: true,
              allow_mixed_skus: true,
              sku_price_required: true,
              max_carton_count: 1000,
              max_length: 10000,
              max_width: 10000,
              max_height: 10000,
              max_weight: 10000,
              max_sku_count_per_carton: 10000,
              max_qty_per_carton: 100,
              max_goods_value_per_carton: 10001,
              currency: "IDR",
            },
          },
          pickup_rules: {
            carton_required: true,
            carton_constraints: {
              length_unit: "cm",
              weight_unit: "kg",
              dimensions_required: true,
              weight_required: true,
              item_declaration_required: true,
              allow_mixed_skus: true,
              sku_price_required: true,
              max_carton_count: 1000,
              max_length: 10000,
              max_width: 10000,
              max_height: 10000,
              max_weight: 10000,
              max_sku_count_per_carton: 10000,
              max_qty_per_carton: 100,
              max_goods_value_per_carton: 10001,
              currency: "IDR",
            },
            available_pickup_address_list: [
              {
                country: "Indonesia",
                province: "***",
                city: "***",
                district: "***",
                sub_district: "***",
                detail_address: "***",
                contact_name: "***",
                contact_phone: "***",
                zipcode: "***",
                pickup_address_id: "PAG9R8N5UV6060",
              },
            ],
          },
        },
        cb_rules: {
          available_cb_shipping_method_list: ["SELF"],
          default_cb_shipping_method: "SELF",
          available_shipping_channel_list: [
            {
              shipping_channel_id: 1001,
              shipping_channel_name: "Example channel",
            },
          ],
          product_declared_price_required: false,
          cn_export_declared_price_required: false,
        },
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getInboundCreationRules(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/get_inbound_creation_rules", {
        method: "GET",
        auth: true,
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getInboundRequestDetail", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
        inbound_request_id: "FBSINID2026110600001",
        response_optional_fields: "Omitted",
      };
      const exampleResponse = {
        basic_info: {
          inbound_request_id: "FBSINID2026110600001",
          inbound_request_status: "APPROVED",
          is_cancelling: false,
          warehouse_id: "IDG",
          shipping_method: "PICKUP",
          creation_source: "SELLER",
          request_inbound_time: 1796493840,
          approved_inbound_time: 1796493840,
          request_pickup_time: 1795971600,
          approved_pickup_time: 1795971600,
          created_time: 1793938358,
          updated_time: 1793938669,
          seller_remark: "test_string",
          cancel_or_reject_reason: "test_string",
          is_cross_dock: false,
          destination_warehouse_id_list: ["test_string"],
          cb_shipping_method: "SELF",
          shipping_channel_id: 1001,
          shipping_channel_name: "Example channel",
          shopee_remark: "test_string",
        },
        qty_summary: {
          request_total_qty: 30,
          approved_total_qty: 30,
          inbound_total_qty: 0,
        },
        inbound_order_list: [
          {
            inbound_id: "INIDG0002611060001",
            warehouse_id: "IDG",
            inbound_order_status: "SCHEDULED",
            expected_delivery_time: 1796493840,
          },
        ],
        sku_list: [
          {
            warehouse_sku_id: "2444877518_1017043170",
            shop_sku_list: [
              {
                shop_sku_id: "2444877519_1017043171",
                shop_item_id: 2444877519,
                shop_model_id: 1017043171,
              },
            ],
            request_qty: 30,
            approved_qty: 30,
            shipped_qty: 30,
            inbound_qty: 0,
            shopee_remark: "approval",
            is_removed: false,
          },
        ],
        warehouse_qty: {
          received_total_qty: 0,
          putaway_total_qty: 0,
          sku_breakdown: [
            {
              warehouse_sku_id: "2444877518_1017043170",
              received_qty: 0,
              putaway_qty: 0,
              shortage_qty: 0,
              damaged_qty: 0,
              surplus_qty: 0,
              wrong_sku_qty: 0,
            },
          ],
        },
        inbound_request_status_history: [
          {
            inbound_request_status: "PENDING_APPROVAL",
            updated_time: 1793938358,
          },
        ],
        shopee_remark_list: [
          {
            inbound_request_status: "PENDING_APPROVAL",
            shopee_remark: "test_string",
            updated_time: 1793938358,
          },
        ],
        pickup_address_snapshot: {
          country: "Indonesia",
          province: "***",
          city: "***",
          district: "***",
          sub_district: "***",
          detail_address: "***",
          contact_name: "***",
          contact_phone: "***",
          zipcode: "***",
          pickup_address_id: "PAG9R8N5UV6060",
        },
        operation_info: {
          can_cancel: false,
        },
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getInboundRequestDetail(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/get_inbound_request_detail", {
        method: "GET",
        auth: true,
        params: exampleRequest,
        timestampPaths: [
          "response.basic_info.request_inbound_time",
          "response.basic_info.approved_inbound_time",
          "response.basic_info.request_pickup_time",
          "response.basic_info.approved_pickup_time",
          "response.basic_info.created_time",
          "response.basic_info.updated_time",
          "response.inbound_order_list.expected_delivery_time",
          "response.inbound_request_status_history.updated_time",
          "response.shopee_remark_list.updated_time",
        ],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getInboundRequestList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
        inbound_request_id: "FBSINID2026110600001",
        inbound_id: "INIDG0002611060001",
        inbound_request_status_list: ["APPROVED", "READY_TO_INBOUND"],
        warehouse_id: "IDE",
        shipping_method: "PICKUP",
        request_inbound_time_from: 1795057200,
        request_inbound_time_to: 1795143600,
        page_no: 1,
        page_size: 20,
        response_optional_fields: "Omitted",
        warehouse_sku_id_list: ["2444877518_1017043170"],
      };
      const exampleResponse = {
        total_count: 1,
        page_no: 1,
        inbound_request_list: [
          {
            inbound_request_id: "FBSINID2026110600001",
            inbound_request_status: "APPROVED",
            is_cancelling: false,
            warehouse_id: "IDG",
            shipping_method: "PICKUP",
            creation_source: "SELLER",
            request_total_qty: 30,
            approved_total_qty: 30,
            inbound_total_qty: 0,
            request_inbound_time: 1796493840,
            approved_inbound_time: 1796493840,
            request_pickup_time: 1795971600,
            approved_pickup_time: 1795971600,
            created_time: 1793938358,
            updated_time: 1793938669,
            inbound_order_list: [
              {
                inbound_id: "INIDG0002611060001",
                warehouse_id: "IDG",
              },
            ],
            is_cross_dock: false,
            destination_warehouse_id_list: ["test_string"],
          },
        ],
        warehouse_qty_list: [
          {
            inbound_request_id: "FBSINID2026110600001",
            received_total_qty: 0,
            putaway_total_qty: 0,
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getInboundRequestList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/get_inbound_request_list", {
        method: "GET",
        auth: true,
        params: exampleRequest,
        timestampPaths: [
          "response.inbound_request_list.request_inbound_time",
          "response.inbound_request_list.approved_inbound_time",
          "response.inbound_request_list.request_pickup_time",
          "response.inbound_request_list.approved_pickup_time",
          "response.inbound_request_list.created_time",
          "response.inbound_request_list.updated_time",
        ],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getInboundTimeSlotList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
        warehouse_id: "IDE",
        shipping_method: "DROPOFF",
        sku_list: [
          {
            warehouse_sku_id: "2303875510_260002185217",
            request_qty: 1,
            vas_list: [
              {
                vas_type: "LABELING",
                bundle_component_qty: 2,
                vas_remark: "FBS inbound request",
              },
            ],
          },
        ],
        pickup_info: {
          pickup_address_id: "PAG9R8N5UV6060",
        },
        has_carton: false,
      };
      const exampleResponse = {
        warehouse_id: "IDE",
        shipping_method: "DROPOFF",
        time_zone: "Asia/Jakarta",
        dropoff_schedule: {
          available_date_list: [
            {
              date: "2026-11-13",
              available_time_slot_list: [
                {
                  request_inbound_time: 1794535200,
                  remaining_quota: 100,
                },
              ],
            },
          ],
          recommended: {
            date: "2026-11-13",
            request_inbound_time: 1794535200,
            remaining_quota: 100,
          },
        },
        pickup_schedule: {
          available_date_list: [
            {
              date: "2026-11-13",
              request_pickup_time: 1795971600,
            },
          ],
          recommended: {
            date: "2026-11-13",
            request_pickup_time: 1795971600,
          },
          pickup_to_warehouse_days: 1,
        },
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getInboundTimeSlotList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/get_inbound_time_slot_list", {
        method: "POST",
        auth: true,
        body: exampleRequest,
        timestampPaths: [
          "response.dropoff_schedule.available_date_list.available_time_slot_list.request_inbound_time",
          "response.dropoff_schedule.recommended.request_inbound_time",
          "response.pickup_schedule.available_date_list.request_pickup_time",
          "response.pickup_schedule.recommended.request_pickup_time",
        ],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getInboundWarehouseList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        warehouse_region: "ID",
      };
      const exampleResponse = {
        warehouse_list: [
          {
            warehouse_id: "IDE",
            warehouse_name: "IDE",
            warehouse_address: "test_string",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getInboundWarehouseList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/get_inbound_warehouse_list", {
        method: "GET",
        auth: true,
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("queryBrShopBlockStatus", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {};
      const exampleResponse = {
        shop_id: 123,
        is_block: true,
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.queryBrShopBlockStatus(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/query_br_shop_block_status", {
        method: "GET",
        auth: true,
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("queryBrShopEnrollmentStatus", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {};
      const exampleResponse = {
        shop_id: 123,
        enrollment_status: 1,
        enable_enrollment_time: 123,
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.queryBrShopEnrollmentStatus(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/query_br_shop_enrollment_status", {
        method: "GET",
        auth: true,
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("queryBrShopInvoiceError", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        page_no: 1,
        page_size: 10,
      };
      const exampleResponse = {
        total: 123,
        list: [
          {
            shop_id: 123,
            biz_request_type: 123,
            biz_request_id: "test_string",
            fail_reason: "test_string",
            fail_type: 123,
            invoice_deadline_time: 123,
            shop_sku_list: [
              {
                shop_item_id: 123,
                shop_model_id: 123,
                shop_item_name: "test_string",
                shop_model_name: "test_string",
                fail_reason: "test_string",
                shop_sku_id: "test_string",
              },
            ],
            invoice_id: "test_string",
            reminder_desc: "test_string",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.queryBrShopInvoiceError(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/query_br_shop_invoice_error", {
        method: "GET",
        auth: true,
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("queryBrSkuBlockStatus", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        shop_sku_id: "123_234",
      };
      const exampleResponse = {
        shop_sku_id: "test_string",
        is_block: true,
        shop_item_id: 123,
        shop_model_id: 123,
        shop_item_name: "test_string",
        shop_model_name: "test_string",
        shop_id: 123,
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.queryBrSkuBlockStatus(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/fbs/query_br_sku_block_status", {
        method: "GET",
        auth: true,
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });
});
