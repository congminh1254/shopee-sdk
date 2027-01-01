// NOTE: This file is auto-generated. Do not edit directly.

import { FetchResponse } from "./fetch.js";
/**
 * Enum generated for field ResponseOptionalFields
 */
export enum ResponseOptionalFields {
  OMITTED = "Omitted",
  EMPTY = "empty",
}
/**
 * Enum generated for field ShopeeRemark
 */
export enum ShopeeRemark {
  APPROVAL = "approval",
  ADJUSTMENT = "adjustment",
}
/**
 * Request parameters for cancel_inbound_request
 *
 * Cancel an IR and check whether cancellation is complete or processing.cancel_status: CANCELLED = complete; CANCELLING = accepted and processing. CANCELLING is not an IR status; confirm completion with get_inbound_request_detail.
 */
export interface CancelInboundRequestRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
  /**
   * One accessible IR ID; up to 64 bytes.
   */
  inbound_request_id: string;
}
/**
 * CancelInboundRequestResponseData sub-interface for CancelInboundRequestResponse
 */
export interface CancelInboundRequestResponseData {
  /**
   * Inbound request identifier.
   */
  inbound_request_id?: string;
  /**
   * CANCELLED: complete. CANCELLING: accepted and processing; check completion with get_inbound_request_detail.
   */
  cancel_status?: string;
}
/**
 * Response payload for cancel_inbound_request
 *
 * Cancel an IR and check whether cancellation is complete or processing.cancel_status: CANCELLED = complete; CANCELLING = accepted and processing. CANCELLING is not an IR status; confirm completion with get_inbound_request_detail.
 */
export type CancelInboundRequestResponse = FetchResponse<CancelInboundRequestResponseData>;
/**
 * CreateInboundRequestVas sub-interface for CreateInboundRequestSku
 */
export interface CreateInboundRequestVas {
  /**
   * VAS type: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU. Must be in supported_vas_list; no duplicate type per SKU.
   */
  vas_type: string;
  /**
   * Required for BUNDLING; must be greater than 0.
   */
  bundle_component_qty?: number;
  /**
   * VAS instructions for this SKU, not an IR seller remark. Required for BUNDLING; max 300 bytes.
   */
  vas_remark?: string;
}
/**
 * CreateInboundRequestSku sub-interface for CreateInboundRequestRequest
 */
export interface CreateInboundRequestSku {
  /**
   * Warehouse SKU ID (MTSKU ID / mtsku_id); unique within sku_list.
   */
  warehouse_sku_id: string;
  /**
   * Requested quantity, greater than 0.
   */
  request_qty: number;
  /**
   * SKU VAS entries (vas_type, bundle_component_qty, vas_remark). Follow current supported_vas_list rules.
   */
  vas_list?: CreateInboundRequestVas[];
  /**
   * CB SLS_OFFICIAL only; required if product_declared_price_required=true. Inapplicable to Local.
   */
  product_declared_price?: number;
  /**
   * CB SLS_OFFICIAL only; required if cn_export_declared_price_required=true. Inapplicable to Local.
   */
  cn_export_declared_price?: number;
}
/**
 * CreateInboundRequestDropoffInfo sub-interface for CreateInboundRequestLocalShipping
 */
export interface CreateInboundRequestDropoffInfo {
  /**
   * DROPOFF required: request_inbound_time from get_inbound_time_slot_list, in Unix seconds. No end time is accepted or synthesized.
   */
  request_inbound_time?: Date | number;
}
/**
 * CreateInboundRequestPickupInfo sub-interface for CreateInboundRequestLocalShipping
 */
export interface CreateInboundRequestPickupInfo {
  /**
   * PICKUP required: request_pickup_time from get_inbound_time_slot_list.
   */
  request_pickup_time?: Date | number;
  /**
   * PICKUP only. Choose from local_rules.pickup_rules.available_pickup_address_list; omit for the default. Custom address objects are unsupported.
   */
  pickup_address_id?: string;
}
/**
 * CreateInboundRequest_CreateInboundRequestSku sub-interface for CreateInboundRequestCarton
 */
export interface CreateInboundRequest_CreateInboundRequestSku {
  /**
   * MTSKU ID (mtsku_id) already declared in this IR.
   */
  warehouse_sku_id: string;
  /**
   * Quantity in this carton; must be greater than 0.
   */
  qty: number;
}
/**
 * CreateInboundRequestCarton sub-interface for CreateInboundRequestLocalShipping
 */
export interface CreateInboundRequestCarton {
  /**
   * Required if dimensions_required=true; in length_unit, max 2 decimal places.
   */
  length?: number;
  /**
   * Required if dimensions_required=true; in length_unit, max 2 decimal places.
   */
  width?: number;
  /**
   * Required if dimensions_required=true; in length_unit, max 2 decimal places.
   */
  height?: number;
  /**
   * Required if weight_required=true; in weight_unit, max 3 decimal places.
   */
  weight?: number;
  /**
   * Required if item_declaration_required=true.
   */
  sku_list?: CreateInboundRequest_CreateInboundRequestSku[];
}
/**
 * CreateInboundRequestLocalShipping sub-interface for CreateInboundRequestRequest
 */
export interface CreateInboundRequestLocalShipping {
  /**
   * Local method: DROPOFF or PICKUP. Supply only its matching dropoff_info or pickup_info.
   */
  shipping_method?: string;
  /**
   * Required for Local DROPOFF; omit for PICKUP.
   */
  dropoff_info?: CreateInboundRequestDropoffInfo;
  /**
   * Required for Local PICKUP; omit for DROPOFF.
   */
  pickup_info?: CreateInboundRequestPickupInfo;
  /**
   * Required only if current carton_required=true; otherwise omit or use []. Any supplied carton must meet all effective carton_constraints, SKU/qty and goods-value checks. With Split Shipment enabled, eligible Local SEA Pickup and whitelisted Dropoff may defer cartons to SC. Match slot-query has_carton to actual carton presence; re-query if changed. Creation rechecks current rules. Later carton completion has no OP API.
   */
  carton_list?: CreateInboundRequestCarton[];
}
/**
 * CreateInboundRequestCbShipping sub-interface for CreateInboundRequestRequest
 */
export interface CreateInboundRequestCbShipping {
  /**
   * SELF = SC Self Shipment (seller-arranged); SLS_OFFICIAL = SC SLS Official B2B Shipping Service. Select an available value from current creation rules.
   */
  cb_shipping_method?: string;
  /**
   * Required for SLS_OFFICIAL; select from cb_rules.available_shipping_channel_list.
   */
  shipping_channel_id?: number;
}
/**
 * Request parameters for create_inbound_request
 *
 * Creates an FBS inbound request (IR) for a Local or cross-border (CB) shop. Local BR is not supported.Before callingGet an available warehouse, current creation rules and eligible SKUs.For Local shipping, query time slots with the same SKUs, quantities, VAS and carton plan. Set has_carton to match actual carton presence; re-query if it changes.Cartons and shipmentFollow carton_required and carton_constraints, including when cartons are optional.With Split Shipment enabled, eligible Local SEA Pickup and whitelisted Dropoff may defer cartons. Complete them in Seller Center; Open Platform has no carton-update or Arrange Shipment API.Retriesclient_request_id is seller-scoped. Use a shop-qualified key for each new request. Retry with the same shop, key and unchanged content.After creationCreation does not confirm approval, shipment or receipt. Use get_inbound_request_detail for one IR or get_inbound_request_list for batches.Auto-approved requests may be APPROVED immediately. Deferred-carton requests may enter PENDING_SHIPMENT_INFO after approval.Recommended pollingAuto-approval: Check within 1 hour, then hourly if still pending.Manual approval: Check daily while awaiting review.These are polling recommendations, not approval SLAs.
 */
export interface CreateInboundRequestRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
  /**
   * Warehouse ID from get_inbound_warehouse_list.
   */
  warehouse_id: string;
  /**
   * Seller-scoped idempotency key: 1–64 bytes after trimming. Retry with the same key and unchanged request.
   */
  client_request_id: string;
  /**
   * Requested SKUs; count/total quantity must meet request_limit.
   */
  sku_list: CreateInboundRequestSku[];
  /**
   * Allow otherwise-eligible delisted SKUs. Default false; all other validation still applies.
   */
  allow_delisted_sku?: boolean;
  /**
   * Required for LOCAL; omit cb_shipping. Local BR creation is unsupported.
   */
  local_shipping?: CreateInboundRequestLocalShipping;
  /**
   * Required for CB; omit local_shipping. No Local cartons or booking dates.
   */
  cb_shipping?: CreateInboundRequestCbShipping;
}
/**
 * CreateInboundRequestError sub-interface for CreateInboundRequestFailedSku
 */
export interface CreateInboundRequestError {
  /**
   * SKU validation error code.
   */
  error?: string;
  /**
   * SKU validation error details.
   */
  message?: string;
}
/**
 * CreateInboundRequestFailedSku sub-interface for CreateInboundRequestResponseData
 */
export interface CreateInboundRequestFailedSku {
  /**
   * Warehouse SKU ID (MTSKU ID / mtsku_id).
   */
  warehouse_sku_id?: string;
  /**
   * Errors for this SKU.
   */
  error_list?: CreateInboundRequestError[];
}
/**
 * CreateInboundRequestResponseData sub-interface for CreateInboundRequestResponse
 */
export interface CreateInboundRequestResponseData {
  /**
   * Seller-scoped idempotency key supplied by the caller.
   */
  client_request_id?: string;
  /**
   * Inbound request identifier.
   */
  inbound_request_id?: string;
  /**
   * SKU-validation failures only, not success. Contains per-SKU errors, including sku_deleted, sku_exiting and sku_not_nominated.
   */
  failed_sku_list?: CreateInboundRequestFailedSku[];
  /**
   * Present only when the requested inbound time is too early. Use this minimum when rebooking.
   */
  min_inbound_time?: Date | number;
}
/**
 * Response payload for create_inbound_request
 *
 * Creates an FBS inbound request (IR) for a Local or cross-border (CB) shop. Local BR is not supported.Before callingGet an available warehouse, current creation rules and eligible SKUs.For Local shipping, query time slots with the same SKUs, quantities, VAS and carton plan. Set has_carton to match actual carton presence; re-query if it changes.Cartons and shipmentFollow carton_required and carton_constraints, including when cartons are optional.With Split Shipment enabled, eligible Local SEA Pickup and whitelisted Dropoff may defer cartons. Complete them in Seller Center; Open Platform has no carton-update or Arrange Shipment API.Retriesclient_request_id is seller-scoped. Use a shop-qualified key for each new request. Retry with the same shop, key and unchanged content.After creationCreation does not confirm approval, shipment or receipt. Use get_inbound_request_detail for one IR or get_inbound_request_list for batches.Auto-approved requests may be APPROVED immediately. Deferred-carton requests may enter PENDING_SHIPMENT_INFO after approval.Recommended pollingAuto-approval: Check within 1 hour, then hourly if still pending.Manual approval: Check daily while awaiting review.These are polling recommendations, not approval SLAs.
 */
export type CreateInboundRequestResponse = FetchResponse<CreateInboundRequestResponseData>;
/**
 * Request parameters for get_inbound_candidate_sku_list
 *
 * Get warehouse items/SKUs for inbound creation, paginated by item.Selling units: CARTON, PACK, PCS, UNKNOWN. Unavailability reasons: DIMENSION_MISSING, NO_USABLE_WAREHOUSE, ONLY_OTHER_WAREHOUSE, TAX_BLOCKED, LABEL_BLACKLISTED, BARCODE_DUPLICATE, OUTER_PACKAGE_UNCONFIRMED, MISSING_PRICE, DELISTED, DELETED, EXITING, NOT_NOMINATED, UNKNOWN; tolerate new values. VAS: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU.
 */
export interface GetInboundCandidateSkuListRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
  /**
   * Available inbound warehouse ID.
   */
  warehouse_id: string;
  /**
   * Comma-separated warehouse SKU IDs (MTSKU ID / mtsku_id); max 50.
   */
  warehouse_sku_id_list?: string[];
  /**
   * Product page number. Default 1.
   */
  page_no?: number;
  /**
   * Products per page. Default 20; max 100.
   */
  page_size?: number;
}
/**
 * GetInboundCandidateSkuListShopSku sub-interface for GetInboundCandidateSkuListModel
 */
export interface GetInboundCandidateSkuListShopSku {
  /**
   * Shop SKU ID (MPSKU ID / mpsku_id): {shop_item_id}_{shop_model_id}.
   */
  shop_sku_id?: string;
  /**
   * Marketplace item ID (MP Item ID).
   */
  shop_item_id?: number;
  /**
   * Marketplace model ID (MP Model ID).
   */
  shop_model_id?: number;
}
/**
 * GetInboundCandidateSkuListDefaultVas sub-interface for GetInboundCandidateSkuListModel
 */
export interface GetInboundCandidateSkuListDefaultVas {
  /**
   * VAS type: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU. Use only types currently supported for this seller.
   */
  vas_type?: string;
  /**
   * Bundling component count; may be omitted.
   */
  bundle_component_qty?: number;
  /**
   * VAS instructions for this SKU, not an IR seller remark. Required for BUNDLING; max 300 bytes.
   */
  vas_remark?: string;
}
/**
 * GetInboundCandidateSkuListModel sub-interface for GetInboundCandidateSkuListItem
 */
export interface GetInboundCandidateSkuListModel {
  /**
   * Warehouse SKU ID (MTSKU ID / mtsku_id).
   */
  warehouse_sku_id?: string;
  /**
   * Model display name.
   */
  model_name?: string;
  /**
   * Shop SKU mappings visible to the authorized shop.
   */
  shop_sku_list?: GetInboundCandidateSkuListShopSku[];
  /**
   * Selling unit: CARTON, PACK, PCS or UNKNOWN.
   */
  selling_type?: string;
  /**
   * Current SKU inbound eligibility; revalidated at submission.
   */
  is_available?: boolean;
  /**
   * Unavailability reasons: DIMENSION_MISSING, NO_USABLE_WAREHOUSE, ONLY_OTHER_WAREHOUSE, TAX_BLOCKED, LABEL_BLACKLISTED, BARCODE_DUPLICATE, OUTER_PACKAGE_UNCONFIRMED, MISSING_PRICE, DELISTED, DELETED, EXITING, NOT_NOMINATED, UNKNOWN. Tolerate new values.
   */
  unavailable_reason_list?: string[];
  /**
   * Default VAS configured for this SKU.
   */
  default_vas_list?: GetInboundCandidateSkuListDefaultVas[];
}
/**
 * GetInboundCandidateSkuListItem sub-interface for GetInboundCandidateSkuListResponseData
 */
export interface GetInboundCandidateSkuListItem {
  /**
   * Warehouse item identifier.
   */
  warehouse_item_id?: string;
  /**
   * Product display name.
   */
  item_name?: string;
  /**
   * Warehouse SKU models for this product.
   */
  model_list?: GetInboundCandidateSkuListModel[];
}
/**
 * GetInboundCandidateSkuListResponseData sub-interface for GetInboundCandidateSkuListResponse
 */
export interface GetInboundCandidateSkuListResponseData {
  /**
   * Total matching products, not SKU models.
   */
  total_count?: number;
  /**
   * Current page number, starting at 1.
   */
  page_no?: number;
  /**
   * Products grouped by warehouse item.
   */
  item_list?: GetInboundCandidateSkuListItem[];
}
/**
 * Response payload for get_inbound_candidate_sku_list
 *
 * Get warehouse items/SKUs for inbound creation, paginated by item.Selling units: CARTON, PACK, PCS, UNKNOWN. Unavailability reasons: DIMENSION_MISSING, NO_USABLE_WAREHOUSE, ONLY_OTHER_WAREHOUSE, TAX_BLOCKED, LABEL_BLACKLISTED, BARCODE_DUPLICATE, OUTER_PACKAGE_UNCONFIRMED, MISSING_PRICE, DELISTED, DELETED, EXITING, NOT_NOMINATED, UNKNOWN; tolerate new values. VAS: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU.
 */
export type GetInboundCandidateSkuListResponse =
  FetchResponse<GetInboundCandidateSkuListResponseData>;
/**
 * Request parameters for get_inbound_creation_rules
 *
 * Get current general and LOCAL/CB creation rules for one warehouse. Only the applicable seller branch returns.carton_required only controls whether non-empty local_shipping.carton_list is mandatory at creation. carton_constraints always returns for an available method and applies to every supplied carton, including optional ones. For supported Local SEA shops, current Split Shipment settings and the Dropoff whitelist may allow deferral to SC; PICKUP is not always carton-required.Rules use current shared settings/services and are rechecked at creation; a prior rule response does not guarantee acceptance. Query slots with has_carton matching planned carton_list and re-query if changed.Enums: seller_type = LOCAL, CB; Local methods = DROPOFF, PICKUP. CB methods: SELF = SC Self Shipment (seller-arranged), SLS_OFFICIAL = SC SLS Official B2B Shipping Service. VAS: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU. BUNDLING requires bundle_component_qty and vas_remark.
 */
export interface GetInboundCreationRulesRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
  /**
   * Required warehouse ID from get_inbound_warehouse_list.
   */
  warehouse_id: string;
}
/**
 * GetInboundCreationRulesRequestLimit sub-interface for GetInboundCreationRulesGeneralRule
 */
export interface GetInboundCreationRulesRequestLimit {
  /**
   * Maximum distinct SKU count.
   */
  max_sku_count?: number;
  /**
   * Minimum distinct SKU count.
   */
  min_sku_count?: number;
  /**
   * Minimum total requested quantity.
   */
  min_total_qty?: number;
  /**
   * Maximum total requested quantity; null means unlimited.
   */
  max_total_qty?: number;
}
/**
 * GetInboundCreationRulesSupportedVas sub-interface for GetInboundCreationRulesGeneralRule
 */
export interface GetInboundCreationRulesSupportedVas {
  /**
   * VAS type: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU. Use only types currently supported for this seller.
   */
  vas_type?: string;
  /**
   * Required VAS fields. BUNDLING requires bundle_component_qty and vas_remark.
   */
  required_fields?: string[];
}
/**
 * GetInboundCreationRulesGeneralRule sub-interface for GetInboundCreationRulesResponseData
 */
export interface GetInboundCreationRulesGeneralRule {
  /**
   * Whether enrollment rules allow creation; feature switches and submission validation still apply.
   */
  can_create?: boolean;
  /**
   * Business reason creation is blocked; empty if not blocked.
   */
  block_reason?: string;
  /**
   * Current per-IR SKU-count and total-quantity limits.
   */
  request_limit?: GetInboundCreationRulesRequestLimit;
  /**
   * Value-added services supported for the seller.
   */
  supported_vas_list?: GetInboundCreationRulesSupportedVas[];
}
/**
 * GetInboundCreationRulesCartonConstraint sub-interface for GetInboundCreationRulesDropoffRule
 */
export interface GetInboundCreationRulesCartonConstraint {
  /**
   * Unit for carton length, width and height.
   */
  length_unit?: string;
  /**
   * Unit for carton weight.
   */
  weight_unit?: string;
  /**
   * Whether carton length, width and height are required.
   */
  dimensions_required?: boolean;
  /**
   * Whether carton weight is required.
   */
  weight_required?: boolean;
  /**
   * Whether each carton must declare SKU quantities.
   */
  item_declaration_required?: boolean;
  /**
   * Whether a carton may mix SKUs.
   */
  allow_mixed_skus?: boolean;
  /**
   * Whether carton SKUs need a configured price.
   */
  sku_price_required?: boolean;
  /**
   * Maximum cartons per IR.
   */
  max_carton_count?: number;
  /**
   * Maximum carton length, in length_unit; null means unlimited.
   */
  max_length?: number;
  /**
   * Maximum carton width, in length_unit; null means unlimited.
   */
  max_width?: number;
  /**
   * Maximum carton height, in length_unit; null means unlimited.
   */
  max_height?: number;
  /**
   * Maximum carton weight, in weight_unit; null means unlimited.
   */
  max_weight?: number;
  /**
   * Maximum SKUs per carton; null means unlimited.
   */
  max_sku_count_per_carton?: number;
  /**
   * Maximum total quantity per carton; null means unlimited.
   */
  max_qty_per_carton?: number;
  /**
   * Effective carton goods-value limit for this shipping method, in currency; null means disabled.
   */
  max_goods_value_per_carton?: number;
  /**
   * Currency of the carton goods-value limit; may be null.
   */
  currency?: string;
}
/**
 * GetInboundCreationRulesDropoffRule sub-interface for GetInboundCreationRulesLocalRule
 */
export interface GetInboundCreationRulesDropoffRule {
  /**
   * Whether current rules require non-empty local_shipping.carton_list at creation. False means optional; returned carton_constraints still apply to every supplied carton.
   */
  carton_required?: boolean;
  /**
   * Effective constraints for this shipping method, returned even if carton_required=false. Every supplied carton must comply; a null upper limit is disabled.
   */
  carton_constraints?: GetInboundCreationRulesCartonConstraint;
}
/**
 * GetInboundCreationRulesAvailablePickupAddress sub-interface for GetInboundCreationRulesPickupRule
 */
export interface GetInboundCreationRulesAvailablePickupAddress {
  /**
   * Country.
   */
  country?: string;
  /**
   * Province or state.
   */
  province?: string;
  /**
   * City.
   */
  city?: string;
  /**
   * District.
   */
  district?: string;
  /**
   * Subdistrict.
   */
  sub_district?: string;
  /**
   * Address detail.
   */
  detail_address?: string;
  /**
   * Contact name.
   */
  contact_name?: string;
  /**
   * Contact phone number; the sample is illustrative.
   */
  contact_phone?: string;
  /**
   * Postal code.
   */
  zipcode?: string;
  /**
   * Encoded pickup address ID; may be omitted, including for historical requests.
   */
  pickup_address_id?: string;
}
/**
 * GetInboundCreationRulesPickupRule sub-interface for GetInboundCreationRulesLocalRule
 */
export interface GetInboundCreationRulesPickupRule {
  /**
   * Whether current PICKUP rules require non-empty carton_list at creation. False permits no cartons when deferral is enabled; returned carton_constraints still apply to supplied cartons. Pickup eligibility/address rules still apply.
   */
  carton_required?: boolean;
  /**
   * Effective constraints for this shipping method, returned even if carton_required=false. Every supplied carton must comply; a null upper limit is disabled.
   */
  carton_constraints?: GetInboundCreationRulesCartonConstraint;
  /**
   * Current selectable pickup addresses.
   */
  available_pickup_address_list?: GetInboundCreationRulesAvailablePickupAddress[];
}
/**
 * GetInboundCreationRulesLocalRule sub-interface for GetInboundCreationRulesResponseData
 */
export interface GetInboundCreationRulesLocalRule {
  /**
   * Local drop-off rules; omitted if unavailable.
   */
  dropoff_rules?: GetInboundCreationRulesDropoffRule;
  /**
   * Local pickup rules; omitted if unavailable.
   */
  pickup_rules?: GetInboundCreationRulesPickupRule;
}
/**
 * GetInboundCreationRulesAvailableShippingChannel sub-interface for GetInboundCreationRulesCbRule
 */
export interface GetInboundCreationRulesAvailableShippingChannel {
  /**
   * Official CB shipping channel ID.
   */
  shipping_channel_id?: number;
  /**
   * Official CB shipping channel display name.
   */
  shipping_channel_name?: string;
}
/**
 * GetInboundCreationRulesCbRule sub-interface for GetInboundCreationRulesResponseData
 */
export interface GetInboundCreationRulesCbRule {
  /**
   * SELF = SC Self Shipment (seller-arranged); SLS_OFFICIAL = SC SLS Official B2B Shipping Service. Select an available value from current creation rules.
   */
  available_cb_shipping_method_list?: string[];
  /**
   * SELF = SC Self Shipment (seller-arranged); SLS_OFFICIAL = SC SLS Official B2B Shipping Service. Select an available value from current creation rules.
   */
  default_cb_shipping_method?: string;
  /**
   * Available official CB shipping channels.
   */
  available_shipping_channel_list?: GetInboundCreationRulesAvailableShippingChannel[];
  /**
   * Whether SLS_OFFICIAL requires product_declared_price for each SKU in the applicable warehouse region.
   */
  product_declared_price_required?: boolean;
  /**
   * Whether SLS_OFFICIAL requires cn_export_declared_price for each SKU.
   */
  cn_export_declared_price_required?: boolean;
}
/**
 * GetInboundCreationRulesResponseData sub-interface for GetInboundCreationRulesResponse
 */
export interface GetInboundCreationRulesResponseData {
  /**
   * Warehouse identifier.
   */
  warehouse_id?: string;
  /**
   * Authorized shop seller type: LOCAL or CB.
   */
  seller_type?: string;
  /**
   * Common creation eligibility and request limits.
   */
  general_rules?: GetInboundCreationRulesGeneralRule;
  /**
   * LOCAL shops only; cb_rules is omitted.
   */
  local_rules?: GetInboundCreationRulesLocalRule;
  /**
   * CB shops only; local_rules is omitted.
   */
  cb_rules?: GetInboundCreationRulesCbRule;
}
/**
 * Response payload for get_inbound_creation_rules
 *
 * Get current general and LOCAL/CB creation rules for one warehouse. Only the applicable seller branch returns.carton_required only controls whether non-empty local_shipping.carton_list is mandatory at creation. carton_constraints always returns for an available method and applies to every supplied carton, including optional ones. For supported Local SEA shops, current Split Shipment settings and the Dropoff whitelist may allow deferral to SC; PICKUP is not always carton-required.Rules use current shared settings/services and are rechecked at creation; a prior rule response does not guarantee acceptance. Query slots with has_carton matching planned carton_list and re-query if changed.Enums: seller_type = LOCAL, CB; Local methods = DROPOFF, PICKUP. CB methods: SELF = SC Self Shipment (seller-arranged), SLS_OFFICIAL = SC SLS Official B2B Shipping Service. VAS: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU. BUNDLING requires bundle_component_qty and vas_remark.
 */
export type GetInboundCreationRulesResponse = FetchResponse<GetInboundCreationRulesResponseData>;
/**
 * Request parameters for get_inbound_request_detail
 *
 * Get IR details, SKUs and the current Shopee remark. Select optional sections explicitly.IR statuses: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED; unmapped responses use UNKNOWN. Shipping methods: DROPOFF, PICKUP, DELAY_ARRANGE_SHIPMENT. creation_source: SELLER, SHOPEE, WMS.ASN statuses: PENDING, PACKED, SHIPPED, SCHEDULED, ARRIVED, WAREHOUSE_PROCESSING, PENDING_PUTAWAY, PUTTING, INBOUND_PROCESSING, INBOUND_DONE, WAREHOUSE_REJECTED, CANCELLED, or UNKNOWN. CB shipping: SELF = SC Self Shipment; SLS_OFFICIAL = SC SLS Official B2B Shipping Service.Optional sections: warehouse_qty, inbound_request_status_history, shopee_remark_list, pickup_address_snapshot, operation_info. operation_info currently includes can_cancel; it is omitted unless explicitly selected.
 */
export interface GetInboundRequestDetailRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
  /**
   * One accessible IR ID; up to 64 bytes.
   */
  inbound_request_id: string;
  /**
   * Comma-separated optional sections: warehouse_qty, inbound_request_status_history, shopee_remark_list, pickup_address_snapshot, operation_info. Omitted/empty, none or [] skips all optional sections. operation_info currently returns can_cancel and invokes eligibility checks only when selected; logistics checks may add latency. basic_info.shopee_remark is always returned. Access requires matching seller/region and an IR SKU-index association with the authorized shop, consistent with list scope.
   */
  response_optional_fields?: ResponseOptionalFields | (string & {}) | number;
}
/**
 * GetInboundRequestDetailBasicInfo sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailBasicInfo {
  /**
   * Inbound request identifier.
   */
  inbound_request_id?: string;
  /**
   * IR status: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED. Unmapped values return UNKNOWN.
   */
  inbound_request_status?: string;
  /**
   * True while asynchronous cancellation runs; IR status may remain unchanged.
   */
  is_cancelling?: boolean;
  /**
   * Warehouse identifier.
   */
  warehouse_id?: string;
  /**
   * Shipping method: DROPOFF, PICKUP or DELAY_ARRANGE_SHIPMENT.
   */
  shipping_method?: string;
  /**
   * Creation source: SELLER, SHOPEE or WMS.
   */
  creation_source?: string;
  /**
   * Requested inbound slot start, in Unix seconds.
   */
  request_inbound_time?: Date | number;
  /**
   * Approved inbound time, in Unix seconds; 0 if unset.
   */
  approved_inbound_time?: Date | number;
  /**
   * Requested pickup time, in Unix seconds; 0 if inapplicable.
   */
  request_pickup_time?: Date | number;
  /**
   * Approved pickup time, in Unix seconds; 0 if unset.
   */
  approved_pickup_time?: Date | number;
  /**
   * Creation time, in Unix seconds.
   */
  created_time?: Date | number;
  /**
   * Last update time, in Unix seconds.
   */
  updated_time?: Date | number;
  /**
   * Saved seller remark; empty if absent. Creation accepts no top-level seller remark.
   */
  seller_remark?: string;
  /**
   * Reason for REJECTED or CANCELLED; empty for other statuses or if unrecorded.
   */
  cancel_or_reject_reason?: string;
  /**
   * Whether an associated inbound order uses cross-dock fulfillment.
   */
  is_cross_dock?: boolean;
  /**
   * Destination warehouse IDs for cross-dock fulfillment.
   */
  destination_warehouse_id_list?: string[];
  /**
   * SELF = SC Self Shipment (seller-arranged); SLS_OFFICIAL = SC SLS Official B2B Shipping Service. Select an available value from current creation rules.
   */
  cb_shipping_method?: string;
  /**
   * Official CB shipping channel ID; may be omitted.
   */
  shipping_channel_id?: number;
  /**
   * Official CB shipping channel display name; may be omitted.
   */
  shipping_channel_name?: string;
  /**
   * Current-status Shopee remark. Always returned; empty if unrecorded.
   */
  shopee_remark?: string;
}
/**
 * GetInboundRequestDetailQtySummary sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailQtySummary {
  /**
   * Total requested quantity for this IR.
   */
  request_total_qty?: number;
  /**
   * Total quantity approved by Shopee.
   */
  approved_total_qty?: number;
  /**
   * Inbound quantity total across applicable inbound orders.
   */
  inbound_total_qty?: number;
}
/**
 * GetInboundRequestDetailInboundOrder sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailInboundOrder {
  /**
   * Inbound order identifier.
   */
  inbound_id?: string;
  /**
   * Warehouse identifier.
   */
  warehouse_id?: string;
  /**
   * ASN status: PENDING, PACKED, SHIPPED, SCHEDULED, ARRIVED, WAREHOUSE_PROCESSING, PENDING_PUTAWAY, PUTTING, INBOUND_PROCESSING, INBOUND_DONE, WAREHOUSE_REJECTED, CANCELLED, or UNKNOWN.
   */
  inbound_order_status?: string;
  /**
   * Expected inbound delivery time, in Unix seconds; 0 if unset.
   */
  expected_delivery_time?: Date | number;
}
/**
 * GetInboundRequestDetailShopSku sub-interface for GetInboundRequestDetailSku
 */
export interface GetInboundRequestDetailShopSku {
  /**
   * Shop SKU ID (MPSKU ID / mpsku_id): {shop_item_id}_{shop_model_id}.
   */
  shop_sku_id?: string;
  /**
   * Marketplace item ID (MP Item ID).
   */
  shop_item_id?: number;
  /**
   * Marketplace model ID (MP Model ID).
   */
  shop_model_id?: number;
}
/**
 * GetInboundRequestDetailSku sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailSku {
  /**
   * Warehouse SKU ID (MTSKU ID / mtsku_id).
   */
  warehouse_sku_id?: string;
  /**
   * Shop SKU mappings visible to the authorized shop.
   */
  shop_sku_list?: GetInboundRequestDetailShopSku[];
  /**
   * Requested quantity for this SKU.
   */
  request_qty?: number;
  /**
   * Approved quantity for this SKU.
   */
  approved_qty?: number;
  /**
   * Shipped quantity excluding cancelled inbound orders; null if no order is available to aggregate.
   */
  shipped_qty?: number;
  /**
   * Inbound quantity for this SKU.
   */
  inbound_qty?: number;
  /**
   * Shopee approval/adjustment remark for this SKU row.
   */
  shopee_remark?: ShopeeRemark | (string & {}) | number;
  /**
   * Whether this SKU row was removed from this IR; unrelated to product deletion/delisting.
   */
  is_removed?: boolean;
}
/**
 * GetInboundRequestDetailSkuBreakdown sub-interface for GetInboundRequestDetailWarehouseQty
 */
export interface GetInboundRequestDetailSkuBreakdown {
  /**
   * Warehouse SKU ID (MTSKU ID / mtsku_id).
   */
  warehouse_sku_id?: string;
  /**
   * Quantity of this SKU received by the warehouse.
   */
  received_qty?: number;
  /**
   * Quantity of this SKU put away by the warehouse.
   */
  putaway_qty?: number;
  /**
   * Warehouse shortage quantity for this SKU.
   */
  shortage_qty?: number;
  /**
   * Warehouse damaged quantity for this SKU.
   */
  damaged_qty?: number;
  /**
   * Warehouse surplus quantity for this SKU.
   */
  surplus_qty?: number;
  /**
   * Warehouse wrong-SKU quantity for this SKU.
   */
  wrong_sku_qty?: number;
}
/**
 * GetInboundRequestDetailWarehouseQty sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailWarehouseQty {
  /**
   * Total quantity received by the warehouse.
   */
  received_total_qty?: number;
  /**
   * Total quantity put away by the warehouse.
   */
  putaway_total_qty?: number;
  /**
   * Warehouse quantities by SKU.
   */
  sku_breakdown?: GetInboundRequestDetailSkuBreakdown[];
}
/**
 * GetInboundRequestDetailInboundRequestStatusHistory sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailInboundRequestStatusHistory {
  /**
   * IR status: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED. Unmapped values return UNKNOWN.
   */
  inbound_request_status?: string;
  /**
   * Time of this IR status transition, in Unix seconds.
   */
  updated_time?: Date | number;
}
/**
 * GetInboundRequestDetailShopeeRemark sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailShopeeRemark {
  /**
   * IR status: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED. Unmapped values return UNKNOWN.
   */
  inbound_request_status?: string;
  /**
   * Latest remark for this status; not a full edit history.
   */
  shopee_remark?: string;
  /**
   * Last edit time of this Shopee remark, in Unix seconds.
   */
  updated_time?: Date | number;
}
/**
 * GetInboundRequestDetailPickupAddressSnapshot sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailPickupAddressSnapshot {
  /**
   * Country.
   */
  country?: string;
  /**
   * Province or state.
   */
  province?: string;
  /**
   * City.
   */
  city?: string;
  /**
   * District.
   */
  district?: string;
  /**
   * Subdistrict.
   */
  sub_district?: string;
  /**
   * Address detail.
   */
  detail_address?: string;
  /**
   * Contact name.
   */
  contact_name?: string;
  /**
   * Contact phone number; the sample is illustrative.
   */
  contact_phone?: string;
  /**
   * Postal code.
   */
  zipcode?: string;
  /**
   * Encoded pickup address ID; may be omitted, including for historical requests.
   */
  pickup_address_id?: string;
}
/**
 * GetInboundRequestDetailOperationInfo sub-interface for GetInboundRequestDetailResponseData
 */
export interface GetInboundRequestDetailOperationInfo {
  /**
   * Whether this IR can currently be cancelled through OpenAPI. Combines the OpenAPI cancellation switch with Seller Center rules for IR/ASN states, is_cancelling, IBT restrictions, pickup cutoff and applicable logistics status. Always included, even when false, inside a selected operation_info object. Cancellation revalidates current conditions. Dependency failures return an API error, not a false value.
   */
  can_cancel?: boolean;
}
/**
 * GetInboundRequestDetailResponseData sub-interface for GetInboundRequestDetailResponse
 */
export interface GetInboundRequestDetailResponseData {
  /**
   * Basic IR information.
   */
  basic_info?: GetInboundRequestDetailBasicInfo;
  /**
   * Requested, approved and inbound quantity totals.
   */
  qty_summary?: GetInboundRequestDetailQtySummary;
  /**
   * Inbound orders associated with this IR.
   */
  inbound_order_list?: GetInboundRequestDetailInboundOrder[];
  /**
   * SKU-level business data.
   */
  sku_list?: GetInboundRequestDetailSku[];
  /**
   * Optional real-time warehouse receipt/putaway quantities; may be omitted.
   */
  warehouse_qty?: GetInboundRequestDetailWarehouseQty;
  /**
   * Optional IR status history, in chronological order; returned only when selected.
   */
  inbound_request_status_history?: GetInboundRequestDetailInboundRequestStatusHistory[];
  /**
   * Optional latest Shopee remark per recorded status; not a full edit history.
   */
  shopee_remark_list?: GetInboundRequestDetailShopeeRemark[];
  /**
   * Saved request-time pickup address, not the current shop address. Omitted unless selected and available.
   */
  pickup_address_snapshot?: GetInboundRequestDetailPickupAddressSnapshot;
  /**
   * Optional operation capabilities, returned only when operation_info is explicitly selected in response_optional_fields. Currently includes can_cancel only. Omitted by default; no capability checks run when omitted.
   */
  operation_info?: GetInboundRequestDetailOperationInfo;
}
/**
 * Response payload for get_inbound_request_detail
 *
 * Get IR details, SKUs and the current Shopee remark. Select optional sections explicitly.IR statuses: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED; unmapped responses use UNKNOWN. Shipping methods: DROPOFF, PICKUP, DELAY_ARRANGE_SHIPMENT. creation_source: SELLER, SHOPEE, WMS.ASN statuses: PENDING, PACKED, SHIPPED, SCHEDULED, ARRIVED, WAREHOUSE_PROCESSING, PENDING_PUTAWAY, PUTTING, INBOUND_PROCESSING, INBOUND_DONE, WAREHOUSE_REJECTED, CANCELLED, or UNKNOWN. CB shipping: SELF = SC Self Shipment; SLS_OFFICIAL = SC SLS Official B2B Shipping Service.Optional sections: warehouse_qty, inbound_request_status_history, shopee_remark_list, pickup_address_snapshot, operation_info. operation_info currently includes can_cancel; it is omitted unless explicitly selected.
 */
export type GetInboundRequestDetailResponse = FetchResponse<GetInboundRequestDetailResponseData>;
/**
 * Request parameters for get_inbound_request_list
 *
 * List IRs within the authorized shop, seller and region. Filter by IR, inbound order, warehouse SKU, status or requested inbound time.IR statuses: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED; unmapped responses use UNKNOWN. Shipping methods: DROPOFF, PICKUP, DELAY_ARRANGE_SHIPMENT. creation_source: SELLER, SHOPEE, WMS.Optional section: warehouse_qty_list.
 */
export interface GetInboundRequestListRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
  /**
   * Exact inbound request ID; up to 64 bytes.
   */
  inbound_request_id?: string;
  /**
   * Exact inbound order ID; up to 64 bytes.
   */
  inbound_id?: string;
  /**
   * Comma-separated IR statuses (max 20): PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED. DRAFT and CANCELLING are unsupported.
   */
  inbound_request_status_list?: string[];
  /**
   * Filter by an available warehouse.
   */
  warehouse_id?: string;
  /**
   * DROPOFF, PICKUP or DELAY_ARRANGE_SHIPMENT.
   */
  shipping_method?: string;
  /**
   * Optional Unix-second range: provide both from/to, from <= to, span <=90 days, including exact-ID queries. Omit both for no time filter (no default 90-day range). CB requests may have no requested inbound time.
   */
  request_inbound_time_from?: Date | number;
  /**
   * Optional Unix-second range: provide both from/to, from <= to, span <=90 days, including exact-ID queries. Omit both for no time filter (no default 90-day range). CB requests may have no requested inbound time.
   */
  request_inbound_time_to?: Date | number;
  /**
   * Page number. Default: 1.
   */
  page_no?: number;
  /**
   * Rows per page. Default 20; max 100, or 20 with warehouse_qty_list.
   */
  page_size?: number;
  /**
   * Comma-separated optional sections: warehouse_qty_list. Omitted/empty skips optional data and WMS. Max page_size: 20 with quantities; otherwise 100.
   */
  response_optional_fields?: ResponseOptionalFields | (string & {}) | number;
  /**
   * Comma-separated MTSKU IDs (max 50). Match any listed SKU AND all other filters; results and total_count count distinct IRs.
   */
  warehouse_sku_id_list?: string[];
}
/**
 * GetInboundRequestListInboundOrder sub-interface for GetInboundRequestListInboundRequest
 */
export interface GetInboundRequestListInboundOrder {
  /**
   * Inbound order identifier.
   */
  inbound_id?: string;
  /**
   * Warehouse identifier.
   */
  warehouse_id?: string;
}
/**
 * GetInboundRequestListInboundRequest sub-interface for GetInboundRequestListResponseData
 */
export interface GetInboundRequestListInboundRequest {
  /**
   * Inbound request identifier.
   */
  inbound_request_id?: string;
  /**
   * IR status: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED. Unmapped values return UNKNOWN.
   */
  inbound_request_status?: string;
  /**
   * True while asynchronous cancellation runs; IR status may remain unchanged.
   */
  is_cancelling?: boolean;
  /**
   * Warehouse identifier.
   */
  warehouse_id?: string;
  /**
   * Shipping method: DROPOFF, PICKUP or DELAY_ARRANGE_SHIPMENT.
   */
  shipping_method?: string;
  /**
   * Creation source: SELLER, SHOPEE or WMS.
   */
  creation_source?: string;
  /**
   * Total requested quantity for this IR.
   */
  request_total_qty?: number;
  /**
   * Total quantity approved by Shopee.
   */
  approved_total_qty?: number;
  /**
   * Inbound quantity total across applicable inbound orders.
   */
  inbound_total_qty?: number;
  /**
   * Requested inbound slot start, in Unix seconds.
   */
  request_inbound_time?: Date | number;
  /**
   * Approved inbound time, in Unix seconds; 0 if unset.
   */
  approved_inbound_time?: Date | number;
  /**
   * Requested pickup time, in Unix seconds; 0 if inapplicable.
   */
  request_pickup_time?: Date | number;
  /**
   * Approved pickup time, in Unix seconds; 0 if unset.
   */
  approved_pickup_time?: Date | number;
  /**
   * Creation time, in Unix seconds.
   */
  created_time?: Date | number;
  /**
   * Last update time, in Unix seconds.
   */
  updated_time?: Date | number;
  /**
   * Inbound orders associated with this IR.
   */
  inbound_order_list?: GetInboundRequestListInboundOrder[];
  /**
   * Whether an associated inbound order uses cross-dock fulfillment.
   */
  is_cross_dock?: boolean;
  /**
   * Destination warehouse IDs for cross-dock fulfillment.
   */
  destination_warehouse_id_list?: string[];
}
/**
 * GetInboundRequestListWarehouseQty sub-interface for GetInboundRequestListResponseData
 */
export interface GetInboundRequestListWarehouseQty {
  /**
   * Inbound request identifier.
   */
  inbound_request_id?: string;
  /**
   * Total quantity received by the warehouse.
   */
  received_total_qty?: number;
  /**
   * Total quantity put away by the warehouse.
   */
  putaway_total_qty?: number;
}
/**
 * GetInboundRequestListResponseData sub-interface for GetInboundRequestListResponse
 */
export interface GetInboundRequestListResponseData {
  /**
   * Total number of matching records.
   */
  total_count?: number;
  /**
   * Current page number, starting at 1.
   */
  page_no?: number;
  /**
   * IRs matching all filters and accessible to the authorized shop.
   */
  inbound_request_list?: GetInboundRequestListInboundRequest[];
  /**
   * Optional real-time warehouse quantities, keyed by inbound_request_id; may be omitted.
   */
  warehouse_qty_list?: GetInboundRequestListWarehouseQty[];
}
/**
 * Response payload for get_inbound_request_list
 *
 * List IRs within the authorized shop, seller and region. Filter by IR, inbound order, warehouse SKU, status or requested inbound time.IR statuses: PENDING_APPROVAL, PENDING_SELLER_APPROVAL, PENDING_SHIPMENT_INFO, APPROVED, READY_TO_INBOUND, INBOUND_IN_PROGRESS, PARTIAL_INBOUND, CLOSED, COMPLETED, REJECTED, CANCELLED, EXPIRED; unmapped responses use UNKNOWN. Shipping methods: DROPOFF, PICKUP, DELAY_ARRANGE_SHIPMENT. creation_source: SELLER, SHOPEE, WMS.Optional section: warehouse_qty_list.
 */
export type GetInboundRequestListResponse = FetchResponse<GetInboundRequestListResponseData>;
/**
 * GetInboundTimeSlotListVas sub-interface for GetInboundTimeSlotListSku
 */
export interface GetInboundTimeSlotListVas {
  /**
   * VAS type: LABELING, BUNDLING, REPACKAGING, OPEN_CARTON, TEAR_BUNDLE, TRUCK_UNLOADING, INBOUND_AS_NEW_SKU. Must be in supported_vas_list; no duplicate type per SKU.
   */
  vas_type: string;
  /**
   * Required for BUNDLING; must be greater than 0.
   */
  bundle_component_qty?: number;
  /**
   * VAS instructions for this SKU, not an IR seller remark. Required for BUNDLING; max 300 bytes.
   */
  vas_remark?: string;
}
/**
 * GetInboundTimeSlotListSku sub-interface for GetInboundTimeSlotListRequest
 */
export interface GetInboundTimeSlotListSku {
  /**
   * Warehouse SKU ID (MTSKU ID / mtsku_id); unique within sku_list.
   */
  warehouse_sku_id: string;
  /**
   * Requested quantity, greater than 0.
   */
  request_qty: number;
  /**
   * SKU VAS entries (vas_type, bundle_component_qty, vas_remark). Follow current supported_vas_list rules.
   */
  vas_list?: GetInboundTimeSlotListVas[];
}
/**
 * GetInboundTimeSlotListPickupInfo sub-interface for GetInboundTimeSlotListRequest
 */
export interface GetInboundTimeSlotListPickupInfo {
  /**
   * PICKUP only. Select an ID from local_rules.pickup_rules.available_pickup_address_list; omit for the default address.
   */
  pickup_address_id?: string;
}
/**
 * Request parameters for get_inbound_time_slot_list
 *
 * Get Local drop-off/pickup dates from the shared SC quota service. Current settings, capacity and request data determine dates, slots, cutoffs, pickup transit SLA and recommendations. OP adds no ISR X/Y date window or fixed-day guarantee.Set has_carton=true only for a planned non-empty local_shipping.carton_list; false/omission means no cartons at creation and may need extra lead time. It does not override carton_required; creation uses actual carton_list. Re-query after changes to cartons, SKUs, quantities, warehouse, shipping method or pickup address.Read-only: no capacity reservation or creation guarantee. CB does not use Local scheduling. shipping_method: DROPOFF or PICKUP.
 */
export interface GetInboundTimeSlotListRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
  /**
   * Available inbound warehouse ID.
   */
  warehouse_id: string;
  /**
   * DROPOFF or PICKUP, as available in get_inbound_creation_rules.
   */
  shipping_method: string;
  /**
   * Requested SKUs/quantities used to calculate capacity.
   */
  sku_list: GetInboundTimeSlotListSku[];
  /**
   * PICKUP only; omit for the shop's default pickup address.
   */
  pickup_info?: GetInboundTimeSlotListPickupInfo;
  /**
   * Whether planned local_shipping.carton_list is non-empty. Default false. True means cartons at creation; false means none and may require extra lead time. Re-query if changed. Does not override carton_required; creation uses actual carton_list.
   */
  has_carton?: boolean;
}
/**
 * GetInboundTimeSlotListAvailableTimeSlot sub-interface for GetInboundTimeSlotListAvailableDate
 */
export interface GetInboundTimeSlotListAvailableTimeSlot {
  /**
   * Selectable/recommended inbound start, in Unix seconds. Copy to local_shipping.dropoff_info.request_inbound_time; no end time required.
   */
  request_inbound_time?: Date | number;
  /**
   * Remaining business quota, returned only when the SC display switch is on. Uses slot balance, or daily balance for daily options. Not inventory or additional SKU units; lookup reserves nothing.
   */
  remaining_quota?: number;
}
/**
 * GetInboundTimeSlotListAvailableDate sub-interface for GetInboundTimeSlotListDropoffSchedule
 */
export interface GetInboundTimeSlotListAvailableDate {
  /**
   * Warehouse-local date (YYYY-MM-DD), using the returned time zone.
   */
  date?: string;
  /**
   * Selectable inbound starts. Pass request_inbound_time unchanged to creation; no end time. Daily quota uses warehouse-local midnight.
   */
  available_time_slot_list?: GetInboundTimeSlotListAvailableTimeSlot[];
}
/**
 * GetInboundTimeSlotListRecommended sub-interface for GetInboundTimeSlotListDropoffSchedule
 */
export interface GetInboundTimeSlotListRecommended {
  /**
   * Warehouse-local date (YYYY-MM-DD), using the returned time zone.
   */
  date?: string;
  /**
   * Selectable/recommended inbound start, in Unix seconds. Copy to local_shipping.dropoff_info.request_inbound_time; no end time required.
   */
  request_inbound_time?: Date | number;
  /**
   * Remaining business quota, returned only when the SC display switch is on. Uses slot balance, or daily balance for daily options. Not inventory or additional SKU units; lookup reserves nothing.
   */
  remaining_quota?: number;
}
/**
 * GetInboundTimeSlotListDropoffSchedule sub-interface for GetInboundTimeSlotListResponseData
 */
export interface GetInboundTimeSlotListDropoffSchedule {
  /**
   * Available warehouse-local drop-off dates in the current booking window.
   */
  available_date_list?: GetInboundTimeSlotListAvailableDate[];
  /**
   * Optional recommendation from current selectable options; copy its timestamp to the corresponding creation field. Omitted if unavailable.
   */
  recommended?: GetInboundTimeSlotListRecommended;
}
/**
 * GetInboundTimeSlotList_GetInboundTimeSlotListAvailableDate sub-interface for GetInboundTimeSlotListPickupSchedule
 */
export interface GetInboundTimeSlotList_GetInboundTimeSlotListAvailableDate {
  /**
   * Warehouse-local date (YYYY-MM-DD), using the returned time zone.
   */
  date?: string;
  /**
   * Selectable/recommended pickup date at warehouse-local midnight, in Unix seconds. Copy to local_shipping.pickup_info.request_pickup_time. A date selection, not a midnight pickup promise.
   */
  request_pickup_time?: Date | number;
}
/**
 * GetInboundTimeSlotList_GetInboundTimeSlotListRecommended sub-interface for GetInboundTimeSlotListPickupSchedule
 */
export interface GetInboundTimeSlotList_GetInboundTimeSlotListRecommended {
  /**
   * Warehouse-local date (YYYY-MM-DD), using the returned time zone.
   */
  date?: string;
  /**
   * Selectable/recommended pickup date at warehouse-local midnight, in Unix seconds. Copy to local_shipping.pickup_info.request_pickup_time. A date selection, not a midnight pickup promise.
   */
  request_pickup_time?: Date | number;
}
/**
 * GetInboundTimeSlotListPickupSchedule sub-interface for GetInboundTimeSlotListResponseData
 */
export interface GetInboundTimeSlotListPickupSchedule {
  /**
   * Available warehouse-local pickup dates, not warehouse-arrival dates.
   */
  available_date_list?: GetInboundTimeSlotList_GetInboundTimeSlotListAvailableDate[];
  /**
   * Optional recommendation from current selectable options; copy its timestamp to the corresponding creation field. Omitted if unavailable.
   */
  recommended?: GetInboundTimeSlotList_GetInboundTimeSlotListRecommended;
  /**
   * Estimated pickup-to-warehouse transit days; may be fractional or omitted.
   */
  pickup_to_warehouse_days?: number;
}
/**
 * GetInboundTimeSlotListResponseData sub-interface for GetInboundTimeSlotListResponse
 */
export interface GetInboundTimeSlotListResponseData {
  /**
   * Warehouse identifier.
   */
  warehouse_id?: string;
  /**
   * Schedule shipping method: DROPOFF or PICKUP.
   */
  shipping_method?: string;
  /**
   * Warehouse IANA time zone; may be empty when no capacity is available.
   */
  time_zone?: string;
  /**
   * DROPOFF only; available_date_list is empty if no dates are available.
   */
  dropoff_schedule?: GetInboundTimeSlotListDropoffSchedule;
  /**
   * PICKUP only; available_date_list is empty if no dates are available.
   */
  pickup_schedule?: GetInboundTimeSlotListPickupSchedule;
}
/**
 * Response payload for get_inbound_time_slot_list
 *
 * Get Local drop-off/pickup dates from the shared SC quota service. Current settings, capacity and request data determine dates, slots, cutoffs, pickup transit SLA and recommendations. OP adds no ISR X/Y date window or fixed-day guarantee.Set has_carton=true only for a planned non-empty local_shipping.carton_list; false/omission means no cartons at creation and may need extra lead time. It does not override carton_required; creation uses actual carton_list. Re-query after changes to cartons, SKUs, quantities, warehouse, shipping method or pickup address.Read-only: no capacity reservation or creation guarantee. CB does not use Local scheduling. shipping_method: DROPOFF or PICKUP.
 */
export type GetInboundTimeSlotListResponse = FetchResponse<GetInboundTimeSlotListResponseData>;
/**
 * Request parameters for get_inbound_warehouse_list
 *
 * Get the inbound warehouses available to the authorized shop, with names and addresses.
 */
export interface GetInboundWarehouseListRequest {
  /**
   * FBS enrollment region of the shop.
   */
  warehouse_region: string;
}
/**
 * GetInboundWarehouseListWarehouse sub-interface for GetInboundWarehouseListResponseData
 */
export interface GetInboundWarehouseListWarehouse {
  /**
   * Warehouse identifier.
   */
  warehouse_id?: string;
  /**
   * Warehouse display name.
   */
  warehouse_name?: string;
  /**
   * Warehouse address; empty if unconfigured.
   */
  warehouse_address?: string;
}
/**
 * GetInboundWarehouseListResponseData sub-interface for GetInboundWarehouseListResponse
 */
export interface GetInboundWarehouseListResponseData {
  /**
   * Inbound warehouses available to this authorized shop.
   */
  warehouse_list?: GetInboundWarehouseListWarehouse[];
}
/**
 * Response payload for get_inbound_warehouse_list
 *
 * Get the inbound warehouses available to the authorized shop, with names and addresses.
 */
export type GetInboundWarehouseListResponse = FetchResponse<GetInboundWarehouseListResponseData>;
/**
 * Request parameters for query_br_shop_block_status
 *
 * This API checks whether an FBS shop is blocked due to invoice-related issues. When blocked, the shop cannot create new Inbound Requests, and its warehouse inventory is restricted from being sold.
 */
export type QueryBrShopBlockStatusRequest = Record<string, never>;
/**
 * QueryBrShopBlockStatusResponseData sub-interface for QueryBrShopBlockStatusResponse
 */
export interface QueryBrShopBlockStatusResponseData {
  /**
   * Shopee's unique identifier for a shop.
   */
  shop_id?: number;
  /**
   * shop blocked status
   */
  is_block?: boolean;
}
/**
 * Response payload for query_br_shop_block_status
 *
 * This API checks whether an FBS shop is blocked due to invoice-related issues. When blocked, the shop cannot create new Inbound Requests, and its warehouse inventory is restricted from being sold.
 */
export type QueryBrShopBlockStatusResponse = FetchResponse<QueryBrShopBlockStatusResponseData>;
/**
 * Request parameters for query_br_shop_enrollment_status
 *
 * This API checks whether a given shop_id is eligible to enroll in the Brazil Fulfilled-by-Shopee (FBS) service.
 */
export type QueryBrShopEnrollmentStatusRequest = Record<string, never>;
/**
 * QueryBrShopEnrollmentStatusResponseData sub-interface for QueryBrShopEnrollmentStatusResponse
 */
export interface QueryBrShopEnrollmentStatusResponseData {
  /**
   * Shopee's unique identifier for a shop
   */
  shop_id?: number;
  /**
   * 1: enable enrollment2: disable enrollment3: already enrollment
   */
  enrollment_status?: number;
  /**
   * The time of this shop able to enroll FBS.
   */
  enable_enrollment_time?: number;
}
/**
 * Response payload for query_br_shop_enrollment_status
 *
 * This API checks whether a given shop_id is eligible to enroll in the Brazil Fulfilled-by-Shopee (FBS) service.
 */
export type QueryBrShopEnrollmentStatusResponse =
  FetchResponse<QueryBrShopEnrollmentStatusResponseData>;
/**
 * Request parameters for query_br_shop_invoice_error
 *
 * This API handles failed invoice issuance for FBS-related processes, covering Inbound Requests, RTS Requests, Sales Orders, and Move Transfer Orders.
 */
export interface QueryBrShopInvoiceErrorRequest {
  page_no?: number;
  /**
   * max: 100
   */
  page_size?: number;
}
/**
 * QueryBrShopInvoiceErrorShopSku sub-interface for QueryBrShopInvoiceErrorList
 */
export interface QueryBrShopInvoiceErrorShopSku {
  /**
   * ID of item
   */
  shop_item_id?: number;
  /**
   * ID of model
   */
  shop_model_id?: number;
  /**
   * Name of item
   */
  shop_item_name?: string;
  /**
   * Name of model
   */
  shop_model_name?: string;
  /**
   * Invoice issuance failed reason.
   */
  fail_reason?: string;
  shop_sku_id?: string;
}
/**
 * QueryBrShopInvoiceErrorList sub-interface for QueryBrShopInvoiceErrorResponseData
 */
export interface QueryBrShopInvoiceErrorList {
  /**
   * Shopee's unique identifier for a shop.
   */
  shop_id?: number;
  /**
   * 1: Inbound2: Return From Warehouse3: Sales order invoice4: Move Transfer5：IA
   */
  biz_request_type?: number;
  /**
   * Return by default. The business FBS request order ID.
   */
  biz_request_id?: string;
  /**
   * Invoice issuance failed reason.
   */
  fail_reason?: string;
  /**
   * 1: sku tax info error2: seller tax info error
   */
  fail_type?: number;
  /**
   * The expired time of this failed invoice. If expired, then this request order would be cancelled.
   */
  invoice_deadline_time?: number;
  shop_sku_list?: QueryBrShopInvoiceErrorShopSku[];
  /**
   * Invoice ID
   */
  invoice_id?: string;
  /**
   * remind seller if this block issue is not solved , it will block the shop or item
   */
  reminder_desc?: string;
}
/**
 * QueryBrShopInvoiceErrorResponseData sub-interface for QueryBrShopInvoiceErrorResponse
 */
export interface QueryBrShopInvoiceErrorResponseData {
  total?: number;
  list?: QueryBrShopInvoiceErrorList[];
}
/**
 * Response payload for query_br_shop_invoice_error
 *
 * This API handles failed invoice issuance for FBS-related processes, covering Inbound Requests, RTS Requests, Sales Orders, and Move Transfer Orders.
 */
export type QueryBrShopInvoiceErrorResponse = FetchResponse<QueryBrShopInvoiceErrorResponseData>;
/**
 * Request parameters for query_br_sku_block_status
 *
 * This API checks whether an FBS product is blocked due to invoice-related issues. When blocked, the product cannot be included in new Inbound Requests, and its warehouse inventory is restricted from being sold.
 */
export interface QueryBrSkuBlockStatusRequest {
  shop_sku_id: string;
}
/**
 * QueryBrSkuBlockStatusResponseData sub-interface for QueryBrSkuBlockStatusResponse
 */
export interface QueryBrSkuBlockStatusResponseData {
  /**
   * itemID_modelID
   */
  shop_sku_id?: string;
  /**
   * product is blocked and warehouse stock cannot be sold
   */
  is_block?: boolean;
  /**
   * ID of item
   */
  shop_item_id?: number;
  /**
   * ID of model
   */
  shop_model_id?: number;
  /**
   * Name of Item
   */
  shop_item_name?: string;
  /**
   * Name of model
   */
  shop_model_name?: string;
  shop_id?: number;
}
/**
 * Response payload for query_br_sku_block_status
 *
 * This API checks whether an FBS product is blocked due to invoice-related issues. When blocked, the product cannot be included in new Inbound Requests, and its warehouse inventory is restricted from being sold.
 */
export type QueryBrSkuBlockStatusResponse = FetchResponse<QueryBrSkuBlockStatusResponseData>;
