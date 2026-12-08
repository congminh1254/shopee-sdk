// NOTE: This file is auto-generated. Do not edit directly.

import {
  CancelInboundRequestRequest,
  CancelInboundRequestResponse,
  CreateInboundRequestRequest,
  CreateInboundRequestResponse,
  GetInboundCandidateSkuListRequest,
  GetInboundCandidateSkuListResponse,
  GetInboundCreationRulesRequest,
  GetInboundCreationRulesResponse,
  GetInboundRequestDetailRequest,
  GetInboundRequestDetailResponse,
  GetInboundRequestListRequest,
  GetInboundRequestListResponse,
  GetInboundTimeSlotListRequest,
  GetInboundTimeSlotListResponse,
  GetInboundWarehouseListRequest,
  GetInboundWarehouseListResponse,
  QueryBrShopBlockStatusRequest,
  QueryBrShopBlockStatusResponse,
  QueryBrShopEnrollmentStatusRequest,
  QueryBrShopEnrollmentStatusResponse,
  QueryBrShopInvoiceErrorRequest,
  QueryBrShopInvoiceErrorResponse,
  QueryBrSkuBlockStatusRequest,
  QueryBrSkuBlockStatusResponse,
} from "../schemas/fbs.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
import { RequestOptions } from "../schemas/fetch.js";
export class FbsManager extends BaseManager {
  constructor(config: ShopeeConfig) {
    super(config);
  }
  /**
   * Cancel an IR and check whether cancellation is complete or processing.cancel_status: CANCELLED = complete; CANCELLING = accepted and processing. CANCELLING is not an IR status; confirm completion with get_inbound_request_detail.
   *
   * @param {CancelInboundRequestRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<CancelInboundRequestResponse>} Promise resolving to the response
   */
  public async cancelInboundRequest(
    params: CancelInboundRequestRequest,
    options?: RequestOptions
  ): Promise<CancelInboundRequestResponse> {
    return ShopeeFetch.fetch<CancelInboundRequestResponse>(
      this.config,
      "/fbs/cancel_inbound_request",
      {
        method: "POST",
        auth: true,
        body: params,
        request: options,
      }
    );
  }
  /**
   * Creates an FBS inbound request (IR) for a Local or cross-border (CB) shop. Local BR is not supported.Before callingGet an available warehouse, current creation rules and eligible SKUs.For Local shipping, query time slots with the same SKUs, quantities, VAS and carton plan. Set has_carton to match actual carton presence; re-query if it changes.Cartons and shipmentFollow carton_required and carton_constraints, including when cartons are optional.With Split Shipment enabled, eligible Local SEA Pickup and whitelisted Dropoff may defer cartons. Complete them in Seller Center; Open Platform has no carton-update or Arrange Shipment API.Retriesclient_request_id is seller-scoped. Use a shop-qualified key for each new request. Retry with the same shop, key and unchanged content.After creationCreation does not confirm approval, shipment or receipt. Use get_inbound_request_detail for one IR or get_inbound_request_list for batches.Auto-approved requests may be APPROVED immediately. Deferred-carton requests may enter PENDING_SHIPMENT_INFO after approval.Recommended pollingAuto-approval: Check within 1 hour, then hourly if still pending.Manual approval: Check daily while awaiting review.These are polling recommendations, not approval SLAs.
   *
   * @param {CreateInboundRequestRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<CreateInboundRequestResponse>} Promise resolving to the response
   */
  public async createInboundRequest(
    params: CreateInboundRequestRequest,
    options?: RequestOptions
  ): Promise<CreateInboundRequestResponse> {
    return ShopeeFetch.fetch<CreateInboundRequestResponse>(
      this.config,
      "/fbs/create_inbound_request",
      {
        method: "POST",
        auth: true,
        body: params,
        request: options,
        timestampPaths: ["response.min_inbound_time"],
      }
    );
  }
  /**
   * Get warehouse items/SKUs for inbound creation, paginated by item.Selling units: CARTON, PACK, PCS, UNKNOWN. Unavailability reasons: DIMENSION_MISSING, NO_USABLE_WAREHOUSE, ONLY_OTHER_WAREHOUSE, TAX_BLOCKED, LABEL_BLACKLISTED, BARCODE_DUPLICATE, OUTER_PACKAGE_UNCONFIRMED, MISSING_PRICE, DELISTED, DELETED, EXITING, NOT_NOMINATED, UNKNOWN; tolerate new values. VAS: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU.
   *
   * @param {GetInboundCandidateSkuListRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<GetInboundCandidateSkuListResponse>} Promise resolving to the response
   */
  public async getInboundCandidateSkuList(
    params: GetInboundCandidateSkuListRequest,
    options?: RequestOptions
  ): Promise<GetInboundCandidateSkuListResponse> {
    return ShopeeFetch.fetch<GetInboundCandidateSkuListResponse>(
      this.config,
      "/fbs/get_inbound_candidate_sku_list",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
      }
    );
  }
  /**
   * Get current general and LOCAL/CB creation rules for one warehouse. Only the applicable seller branch returns.carton_required only controls whether non-empty local_shipping.carton_list is mandatory at creation. carton_constraints always returns for an available method and applies to every supplied carton, including optional ones. For supported Local SEA shops, current Split Shipment settings and the Dropoff whitelist may allow deferral to SC; PICKUP is not always carton-required.Rules use current shared settings/services and are rechecked at creation; a prior rule response does not guarantee acceptance. Query slots with has_carton matching planned carton_list and re-query if changed.Enums: seller_type = LOCAL, CB; Local methods = DROPOFF, PICKUP. CB methods: SELF = SC Self Shipment (seller-arranged), SLS_OFFICIAL = SC SLS Official B2B Shipping Service. VAS: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU. BUNDLING requires bundle_component_qty and vas_remark.
   *
   * @param {GetInboundCreationRulesRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<GetInboundCreationRulesResponse>} Promise resolving to the response
   */
  public async getInboundCreationRules(
    params: GetInboundCreationRulesRequest,
    options?: RequestOptions
  ): Promise<GetInboundCreationRulesResponse> {
    return ShopeeFetch.fetch<GetInboundCreationRulesResponse>(
      this.config,
      "/fbs/get_inbound_creation_rules",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
      }
    );
  }
  /**
   * Get IR details, SKUs and the current Shopee remark. Select optional sections explicitly.IR statuses: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED; unmapped responses use UNKNOWN. Shipping methods: DROPOFF, PICKUP, DELAY_ARRANGE_SHIPMENT. creation_source: SELLER, SHOPEE, WMS.ASN statuses: PENDING, PACKED, SHIPPED, SCHEDULED, ARRIVED, WAREHOUSE_PROCESSING, PENDING_PUTAWAY, PUTTING, INBOUND_PROCESSING, INBOUND_DONE, WAREHOUSE_REJECTED, CANCELLED, or UNKNOWN. CB shipping: SELF = SC Self Shipment; SLS_OFFICIAL = SC SLS Official B2B Shipping Service.Optional sections: warehouse_qty, inbound_request_status_history, shopee_remark_list, pickup_address_snapshot, operation_info. operation_info currently includes can_cancel; it is omitted unless explicitly selected.
   *
   * @param {GetInboundRequestDetailRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<GetInboundRequestDetailResponse>} Promise resolving to the response
   */
  public async getInboundRequestDetail(
    params: GetInboundRequestDetailRequest,
    options?: RequestOptions
  ): Promise<GetInboundRequestDetailResponse> {
    return ShopeeFetch.fetch<GetInboundRequestDetailResponse>(
      this.config,
      "/fbs/get_inbound_request_detail",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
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
      }
    );
  }
  /**
   * List IRs within the authorized shop, seller and region. Filter by IR, inbound order, warehouse SKU, status or requested inbound time.IR statuses: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED; unmapped responses use UNKNOWN. Shipping methods: DROPOFF, PICKUP, DELAY_ARRANGE_SHIPMENT. creation_source: SELLER, SHOPEE, WMS.Optional section: warehouse_qty_list.
   *
   * @param {GetInboundRequestListRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<GetInboundRequestListResponse>} Promise resolving to the response
   */
  public async getInboundRequestList(
    params: GetInboundRequestListRequest,
    options?: RequestOptions
  ): Promise<GetInboundRequestListResponse> {
    return ShopeeFetch.fetch<GetInboundRequestListResponse>(
      this.config,
      "/fbs/get_inbound_request_list",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
        timestampPaths: [
          "response.inbound_request_list.request_inbound_time",
          "response.inbound_request_list.approved_inbound_time",
          "response.inbound_request_list.request_pickup_time",
          "response.inbound_request_list.approved_pickup_time",
          "response.inbound_request_list.created_time",
          "response.inbound_request_list.updated_time",
        ],
      }
    );
  }
  /**
   * Get Local drop-off/pickup dates from the shared SC quota service. Current settings, capacity and request data determine dates, slots, cutoffs, pickup transit SLA and recommendations. OP adds no ISR X/Y date window or fixed-day guarantee.Set has_carton=true only for a planned non-empty local_shipping.carton_list; false/omission means no cartons at creation and may need extra lead time. It does not override carton_required; creation uses actual carton_list. Re-query after changes to cartons, SKUs, quantities, warehouse, shipping method or pickup address.Read-only: no capacity reservation or creation guarantee. CB does not use Local scheduling. shipping_method: DROPOFF or PICKUP.
   *
   * @param {GetInboundTimeSlotListRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<GetInboundTimeSlotListResponse>} Promise resolving to the response
   */
  public async getInboundTimeSlotList(
    params: GetInboundTimeSlotListRequest,
    options?: RequestOptions
  ): Promise<GetInboundTimeSlotListResponse> {
    return ShopeeFetch.fetch<GetInboundTimeSlotListResponse>(
      this.config,
      "/fbs/get_inbound_time_slot_list",
      {
        method: "POST",
        auth: true,
        body: params,
        request: options,
        timestampPaths: [
          "response.dropoff_schedule.available_date_list.available_time_slot_list.request_inbound_time",
          "response.dropoff_schedule.recommended.request_inbound_time",
          "response.pickup_schedule.available_date_list.request_pickup_time",
          "response.pickup_schedule.recommended.request_pickup_time",
        ],
      }
    );
  }
  /**
   * Get the inbound warehouses available to the authorized shop, with names and addresses.
   *
   * @param {GetInboundWarehouseListRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<GetInboundWarehouseListResponse>} Promise resolving to the response
   */
  public async getInboundWarehouseList(
    params: GetInboundWarehouseListRequest,
    options?: RequestOptions
  ): Promise<GetInboundWarehouseListResponse> {
    return ShopeeFetch.fetch<GetInboundWarehouseListResponse>(
      this.config,
      "/fbs/get_inbound_warehouse_list",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
      }
    );
  }
  /**
   * This API checks whether an FBS shop is blocked due to invoice-related issues. When blocked, the shop cannot create new Inbound Requests, and its warehouse inventory is restricted from being sold.
   *
   * @param {QueryBrShopBlockStatusRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<QueryBrShopBlockStatusResponse>} Promise resolving to the response
   */
  public async queryBrShopBlockStatus(
    params?: QueryBrShopBlockStatusRequest,
    options?: RequestOptions
  ): Promise<QueryBrShopBlockStatusResponse> {
    return ShopeeFetch.fetch<QueryBrShopBlockStatusResponse>(
      this.config,
      "/fbs/query_br_shop_block_status",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
      }
    );
  }
  /**
   * This API checks whether a given shop_id is eligible to enroll in the Brazil Fulfilled-by-Shopee (FBS) service.
   *
   * @param {QueryBrShopEnrollmentStatusRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<QueryBrShopEnrollmentStatusResponse>} Promise resolving to the response
   */
  public async queryBrShopEnrollmentStatus(
    params?: QueryBrShopEnrollmentStatusRequest,
    options?: RequestOptions
  ): Promise<QueryBrShopEnrollmentStatusResponse> {
    return ShopeeFetch.fetch<QueryBrShopEnrollmentStatusResponse>(
      this.config,
      "/fbs/query_br_shop_enrollment_status",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
      }
    );
  }
  /**
   * This API handles failed invoice issuance for FBS-related processes, covering Inbound Requests, RTS Requests, Sales Orders, and Move Transfer Orders.
   *
   * @param {QueryBrShopInvoiceErrorRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<QueryBrShopInvoiceErrorResponse>} Promise resolving to the response
   */
  public async queryBrShopInvoiceError(
    params?: QueryBrShopInvoiceErrorRequest,
    options?: RequestOptions
  ): Promise<QueryBrShopInvoiceErrorResponse> {
    return ShopeeFetch.fetch<QueryBrShopInvoiceErrorResponse>(
      this.config,
      "/fbs/query_br_shop_invoice_error",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
      }
    );
  }
  /**
   * This API checks whether an FBS product is blocked due to invoice-related issues. When blocked, the product cannot be included in new Inbound Requests, and its warehouse inventory is restricted from being sold.
   *
   * @param {QueryBrSkuBlockStatusRequest} params Request parameters
   * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
   * @returns {Promise<QueryBrSkuBlockStatusResponse>} Promise resolving to the response
   */
  public async queryBrSkuBlockStatus(
    params: QueryBrSkuBlockStatusRequest,
    options?: RequestOptions
  ): Promise<QueryBrSkuBlockStatusResponse> {
    return ShopeeFetch.fetch<QueryBrSkuBlockStatusResponse>(
      this.config,
      "/fbs/query_br_sku_block_status",
      {
        method: "GET",
        auth: true,
        params: params,
        request: options,
      }
    );
  }
}
