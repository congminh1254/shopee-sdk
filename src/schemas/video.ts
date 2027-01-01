// NOTE: This file is auto-generated. Do not edit directly.

import { FetchResponse } from "./fetch.js";
/**
 * Request parameters for delete_video
 *
 * Use this API to delete video. You can delete the video for both draft and post status.
 */
export interface DeleteVideoRequest {
  /**
   * You can only select one from video_upload_id_list and post_id_list: - If you want to delete video with draft status, please pass video_upload_id_list.- If you want to delete video with post status, please pass post_id_list.
   */
  video_upload_id_list?: string[];
  /**
   * You can only select one from video_upload_id_list and post_id_list: - If you want to delete video with draft status, please pass video_upload_id_list.- If you want to delete video with post status, please pass post_id_list.
   */
  post_id_list?: string[];
}
/**
 * DeleteVideoSuccess sub-interface for DeleteVideoResponseData
 */
export interface DeleteVideoSuccess {
  /**
   * The video_upload_id delete successfully.
   */
  success_video_upload_id?: string;
  /**
   * The post_id delete successfully.
   */
  success_post_id?: string;
}
/**
 * DeleteVideoFailure sub-interface for DeleteVideoResponseData
 */
export interface DeleteVideoFailure {
  /**
   * Failed video_upload_id.
   */
  fail_video_upload_id?: string;
  /**
   * Failed post_id.
   */
  fail_post_id?: string;
  /**
   * Failed reason of the corresponding video_upload_id or post_id.
   */
  failed_reason?: string;
}
/**
 * DeleteVideoResponseData sub-interface for DeleteVideoResponse
 */
export interface DeleteVideoResponseData {
  /**
   * The list of video delete successfully.
   */
  success_list?: DeleteVideoSuccess[];
  /**
   * The list of video delete deleted.
   */
  failure_list?: DeleteVideoFailure[];
}
/**
 * Response payload for delete_video
 *
 * Use this API to delete video. You can delete the video for both draft and post status.
 */
export type DeleteVideoResponse = FetchResponse<DeleteVideoResponseData>;
/**
 * EditVideoInfoItemInfo sub-interface for EditVideoInfoVideoUpload
 */
export interface EditVideoInfoItemInfo {
  /**
   * Shopee's unique identifier for an item.
   */
  item_id: number;
  /**
   * Product display name in Shopee Video.
   */
  custom_item_name?: string;
}
/**
 * EditVideoInfoAllowInfo sub-interface for EditVideoInfoVideoUpload
 */
export interface EditVideoInfoAllowInfo {
  /**
   * Whether allow duet.
   */
  allow_duet: boolean;
  /**
   * Whether allow stitch.
   */
  allow_stitch: boolean;
}
/**
 * EditVideoInfoScheduledInfo sub-interface for EditVideoInfoVideoUpload
 */
export interface EditVideoInfoScheduledInfo {
  /**
   * Whether post it to Shopee Video at scheduled time.
   */
  scheduled_post: boolean;
  /**
   * Scheduled post time, millisecond timestamp. When scheduled_post is true, scheduled_post_time must not empty.
   */
  scheduled_post_time?: Date | number;
}
/**
 * EditVideoInfoVideoUpload sub-interface for EditVideoInfoRequest
 */
export interface EditVideoInfoVideoUpload {
  /**
   * ID of uploaded video. Obtain from v2.media.get_video_upload_result.
   */
  video_upload_id: string;
  /**
   * Description of the Shopee Video.
   */
  caption?: string;
  /**
   * Selected cover image url of the Shopee Video. Obtain from v2.video.get_cover_list.
   */
  cover_image_url: string;
  /**
   * List of products to be linked with the Shopee Video, no more than 6.
   */
  item_info?: EditVideoInfoItemInfo[];
  /**
   * Whether allow stitch and duet.
   */
  allow_info: EditVideoInfoAllowInfo;
  /**
   * When scheduled_post is true, scheduled_post_time must not empty.When scheduled_post is false, scheduled_post_time must empty.
   */
  scheduled_info: EditVideoInfoScheduledInfo;
  /**
   * Indicates whether the video contains AI-generated or AI-assisted content, such as visuals, voice, avatars, or scripts. Set to true if it does; otherwise, set to false. An AI label will be shown to viewers when set to true. Omit this field to keep the current label for this video.
   */
  aigc_label?: boolean;
}
/**
 * Request parameters for edit_video_info
 *
 * You need to call v2.media.init_video_upload, v2.media.upload_video_part, and v2.media.complete_video_upload to upload the video, and call the v2.media.get_video_upload_result to get the video_upload_id of uploaded video first, then call this API to set video post information. After submit, the video is still draft status, you need to call v2.video.post_video to post the video to Shopee Video. You can only set and update post information before the video is post.
 */
export interface EditVideoInfoRequest {
  /**
   * Video information collection, no more than 5.
   */
  video_upload_list: EditVideoInfoVideoUpload[];
}
/**
 * EditVideoInfoFailure sub-interface for EditVideoInfoResponseData
 */
export interface EditVideoInfoFailure {
  /**
   * Failed video_upload_id.
   */
  fail_video_upload_id?: string;
  /**
   * Failed reason of the corresponding video_upload_id.
   */
  failed_reason?: string;
}
/**
 * EditVideoInfoResponseData sub-interface for EditVideoInfoResponse
 */
export interface EditVideoInfoResponseData {
  /**
   * The list of video_upload_id edit successfully.
   */
  success_list?: string[];
  /**
   * The list of video_upload_id edit failed.
   */
  failure_list?: EditVideoInfoFailure[];
}
/**
 * Response payload for edit_video_info
 *
 * You need to call v2.media.init_video_upload, v2.media.upload_video_part, and v2.media.complete_video_upload to upload the video, and call the v2.media.get_video_upload_result to get the video_upload_id of uploaded video first, then call this API to set video post information. After submit, the video is still draft status, you need to call v2.video.post_video to post the video to Shopee Video. You can only set and update post information before the video is post.
 */
export type EditVideoInfoResponse = FetchResponse<EditVideoInfoResponseData>;
/**
 * Request parameters for get_affiliate_pdp_video_list
 *
 * List affiliate videos linked to this shop's products that are candidates for product detail pages (PDPs) or have been removed by the shop. Candidate data comes from the previous day's snapshot. Use get_product_page_video_eligibility to check the current status before taking action.
 */
export interface GetAffiliatePdpVideoListRequest {
  /**
   * Positive ID of the shop linked to the authorized user.
   */
  shop_id: number;
  /**
   * Page number starting at 1. Only the first 10,000 videos are accessible. Stop when has_more is false. The first page can be empty.
   */
  page_no: number;
  /**
   * Number of videos per page, from 1 to 10 inclusive.
   */
  page_size: number;
  /**
   * Use product_page_videos for PDP candidates or removed_videos for videos removed by this shop.
   */
  video_list_type: string[];
  /**
   * Inclusive start of the publication time range in Unix milliseconds. Must be nonnegative. Provide both post_time_start and post_time_end or omit both.
   */
  post_time_start?: number;
  /**
   * Exclusive end of the publication time range in Unix milliseconds. Must be greater than post_time_start. These bounds filter publication time only.
   */
  post_time_end?: number;
  /**
   * Sort by placed sales (placed_order, default) or confirmed sales (confirmed_order), highest first. Ties are sorted by newest publication time and then by ascending video ID.
   */
  order_type?: string;
  /**
   * Filter by the exact positive ID of a product in this shop. Do not pass item_name in the same request.
   */
  item_id?: number;
  /**
   * Filter by a product name in this shop. Use 1 to 100 characters after trimming whitespace. Matching is case-insensitive. Omit item_id when using this filter.
   */
  item_name?: string;
  /**
   * Filter by affiliate username, ignoring case. Use 1 to 100 characters after trimming whitespace. Can be combined with either product filter.
   */
  user_name?: string;
}
/**
 * GetAffiliatePdpVideoListAffiliateInfo sub-interface for GetAffiliatePdpVideoListList
 */
export interface GetAffiliatePdpVideoListAffiliateInfo {
  /**
   * User ID of the affiliate who published the video.
   */
  user_id?: number;
  /**
   * Affiliate username. Empty if unavailable.
   */
  affiliate_name?: string;
  /**
   * Affiliate avatar URL. Empty if unavailable.
   */
  affiliate_avatar?: string;
}
/**
 * GetAffiliatePdpVideoListItem sub-interface for GetAffiliatePdpVideoListList
 */
export interface GetAffiliatePdpVideoListItem {
  /**
   * ID of the authorized shop.
   */
  shop_id?: number;
  /**
   * ID of the linked product.
   */
  item_id?: number;
  /**
   * Product name.
   */
  item_name?: string;
  /**
   * Product cover URL. Empty if unavailable.
   */
  item_cover_image_url?: string;
}
/**
 * GetAffiliatePdpVideoListList sub-interface for GetAffiliatePdpVideoListResponseData
 */
export interface GetAffiliatePdpVideoListList {
  /**
   * Encoded video ID. Pass this value unchanged to the eligibility and update APIs.
   */
  post_id?: string;
  /**
   * Video caption from the snapshot.
   */
  caption?: string;
  /**
   * Video cover URL. Empty if unavailable.
   */
  cover_image_url?: string;
  /**
   * Publication time as a string containing a Unix timestamp in milliseconds.
   */
  post_time?: string;
  /**
   * Duration in milliseconds. Returns 0 if unavailable.
   */
  duration?: number;
  /**
   * Cumulative video views in the snapshot.
   */
  views?: number;
  /**
   * Cumulative video likes in the snapshot.
   */
  likes?: number;
  /**
   * Cumulative orders placed through this video.
   */
  placed_orders?: number;
  /**
   * Cumulative confirmed orders attributed to this video.
   */
  confirmed_orders?: number;
  /**
   * Cumulative sales from placed orders for this video, in local currency. Returned as a double-precision JSON number.
   */
  placed_sales?: number;
  /**
   * Cumulative sales from confirmed orders for this video, in local currency. Returned as a double-precision JSON number.
   */
  confirmed_sales?: number;
  /**
   * Number of linked products across all shops. Null if the total is unavailable. This may exceed the size of item_list.
   */
  related_item_count?: number;
  /**
   * Affiliate who published the video.
   */
  affiliate_info?: GetAffiliatePdpVideoListAffiliateInfo;
  /**
   * Up to six distinct products currently linked to this video in the authorized shop. Empty if no product details are available.
   */
  item_list?: GetAffiliatePdpVideoListItem[];
  /**
   * Source snapshot date in YYYY-MM-DD format. An unavailable date produces an empty string and a warning.
   */
  grass_date?: string;
  /**
   * candidate_snapshot for product_page_videos or removal_snapshot for removed_videos.
   */
  metrics_source?: string;
}
/**
 * GetAffiliatePdpVideoListResponseData sub-interface for GetAffiliatePdpVideoListResponse
 */
export interface GetAffiliatePdpVideoListResponseData {
  /**
   * Total distinct matching videos, including matches beyond the first 10,000.
   */
  total_count?: number;
  /**
   * True if another page is accessible within the first 10,000 results. Stop requesting pages when false.
   */
  has_more?: boolean;
  /**
   * Videos on the current page. Returns an empty array on page 1 if no videos match.
   */
  list?: GetAffiliatePdpVideoListList[];
}
/**
 * Response payload for get_affiliate_pdp_video_list
 *
 * List affiliate videos linked to this shop's products that are candidates for product detail pages (PDPs) or have been removed by the shop. Candidate data comes from the previous day's snapshot. Use get_product_page_video_eligibility to check the current status before taking action.
 */
export type GetAffiliatePdpVideoListResponse = FetchResponse<GetAffiliatePdpVideoListResponseData>;
/**
 * Request parameters for get_cover_list
 *
 * You need to call v2.media.init_video_upload, v2.media.upload_video_part, and v2.media.complete_video_upload to upload the video, and call the v2.media.get_video_upload_result to get the video_upload_id of uploaded video. After the video is uploaded, obtain the frame-by-frame results and select a specific frame as the video cover.
 */
export interface GetCoverListRequest {
  /**
   * ID of uploaded video. Obtain from v2.media.get_video_upload_result.
   */
  video_upload_id: string;
}
/**
 * GetCoverListResponseData sub-interface for GetCoverListResponse
 */
export interface GetCoverListResponseData {
  /**
   * List of image url for each frame of the uploaded video, you can select one as the video cover when calling v2.video.edit_video_info.
   */
  image_url_list?: string[];
}
/**
 * Response payload for get_cover_list
 *
 * You need to call v2.media.init_video_upload, v2.media.upload_video_part, and v2.media.complete_video_upload to upload the video, and call the v2.media.get_video_upload_result to get the video_upload_id of uploaded video. After the video is uploaded, obtain the frame-by-frame results and select a specific frame as the video cover.
 */
export type GetCoverListResponse = FetchResponse<GetCoverListResponseData>;
/**
 * Request parameters for get_eligible_video_list
 *
 * Returns the authorized user’s published Shopee Videos that are eligible for cross-posting to Meta, newest first. Eligibility data is delayed by at least one day. Use the cursor to retrieve the next page. The response does not include a total count.
 */
export interface GetEligibleVideoListRequest {
  /**
   * Omit this parameter or pass an empty string for the first page. If has_next_page is true, pass the previous next_cursor unchanged for the same authorized user and region. Each cursor expires 20 minutes after it is issued. If it expires, restart from the first page.
   */
  cursor?: string;
  /**
   * Number of eligible videos to return per page. Enter an integer from 1 to 20.
   */
  page_size: number;
}
/**
 * GetEligibleVideoListItem sub-interface for GetEligibleVideoListList
 */
export interface GetEligibleVideoListItem {
  /**
   * ID of the shop that sells the product.
   */
  shop_id?: number;
  /**
   * Unique identifier of the product.
   */
  item_id?: number;
  /**
   * Name of the product.
   */
  item_name?: string;
  /**
   * URL of the product cover image.
   */
  item_cover_image_url?: string;
  /**
   * Lowest price of the product in the local currency.
   */
  min_price?: number;
  /**
   * Highest price of the product in the local currency.
   */
  max_price?: number;
  /**
   * Available stock of the product.
   */
  stock?: number;
}
/**
 * GetEligibleVideoListAllowInfo sub-interface for GetEligibleVideoListList
 */
export interface GetEligibleVideoListAllowInfo {
  /**
   * Whether others can stitch this video.
   */
  allow_stitch?: boolean;
  /**
   * Whether others can create a duet with this video.
   */
  allow_duet?: boolean;
}
/**
 * GetEligibleVideoListList sub-interface for GetEligibleVideoListResponseData
 */
export interface GetEligibleVideoListList {
  /**
   * ID assigned when the video was uploaded.
   */
  video_upload_id?: string;
  /**
   * Unique identifier of the published Shopee Video post.
   */
  post_id?: string;
  /**
   * Publication time of the video as a Unix timestamp in milliseconds.
   */
  post_time?: Date | number;
  /**
   * Video playback URL.
   */
  video_url?: string;
  /**
   * URL of the video cover image.
   */
  cover_image_url?: string;
  /**
   * Caption of the published video.
   */
  caption?: string;
  /**
   * Video duration in milliseconds.
   */
  duration?: number;
  /**
   * Number of views on the published video. Returns 0 when the count is unavailable.
   */
  views?: number;
  /**
   * Number of likes on the published video. Returns 0 when the count is unavailable.
   */
  likes?: number;
  /**
   * Number of comments on the published video. Returns 0 when the count is unavailable.
   */
  comments?: number;
  /**
   * Products linked to the video. This field may be omitted if no products are linked.
   */
  item_list?: GetEligibleVideoListItem[];
  /**
   * Stitch and duet settings, when available.
   */
  allow_info?: GetEligibleVideoListAllowInfo;
  /**
   * Last update time of the video as a Unix timestamp in milliseconds, when available.
   */
  update_time?: Date | number;
}
/**
 * GetEligibleVideoListResponseData sub-interface for GetEligibleVideoListResponse
 */
export interface GetEligibleVideoListResponseData {
  /**
   * Pass this value unchanged as cursor for the next page. It expires 20 minutes after it is issued. An empty string indicates the last page.
   */
  next_cursor?: string;
  /**
   * Whether more eligible videos are available. Stop requesting pages when this is false.
   */
  has_next_page?: boolean;
  /**
   * Eligible videos, ordered by publication time from newest to oldest. Returns an empty array if no videos match.
   */
  list?: GetEligibleVideoListList[];
}
/**
 * Response payload for get_eligible_video_list
 *
 * Returns the authorized user’s published Shopee Videos that are eligible for cross-posting to Meta, newest first. Eligibility data is delayed by at least one day. Use the cursor to retrieve the next page. The response does not include a total count.
 */
export type GetEligibleVideoListResponse = FetchResponse<GetEligibleVideoListResponseData>;
/**
 * Request parameters for get_metric_trend
 *
 * Query video data indicator trends.
 */
export interface GetMetricTrendRequest {
  /**
   * Period Type. Applicable values:DayWeekMonthLast7dLast15dLast30dNote: The end date must align with the Period Type.
   */
  period_type: string;
  /**
   * The end_date format should be "YYYY-MM-DD".- For Day, Last7d, Last15d, and Last30d, the end_date must before current day.- For Week, the end_date must be Sunday and must be less than or equal to the current week.- For Month, the end_date must be the end of the month and must be less than or equal to the current month.
   */
  end_date: string;
}
/**
 * GetMetricTrendVideoTotalMetric sub-interface for GetMetricTrendResponseData
 */
export interface GetMetricTrendVideoTotalMetric {
  /**
   * The placed value of orders from all videos in the period selected.
   */
  placed_sales?: number;
  /**
   * The confirmed value of orders from all videos in the period selected.
   */
  confirmed_sales?: number;
  /**
   * The number of placed orders from all videos in the period selected.
   */
  placed_orders?: number;
  /**
   * The number of confirmed orders from all videos in the period selected.
   */
  confirmed_orders?: number;
  /**
   * Number of item sold from placed orders in the video.
   */
  placed_item_sold?: number;
  /**
   * Number of item sold from confirmed orders in the video.
   */
  confirmed_item_sold?: number;
  /**
   * Number of viewers in the video.
   */
  total_viewers?: number;
  /**
   * Number of views from the video that lasted for more than 3 seconds.
   */
  effective_views?: number;
  /**
   * Total watch duration per video.
   */
  avg_view_duration?: number;
  /**
   * Number of unique buyers who placed order from the video.
   */
  placed_buyers?: number;
  /**
   * Number of unique buyers who confirmed order from the video.
   */
  confirmed_buyers?: number;
  /**
   * Number of "Add To Cart" button clicked for all products in the orange bag during video viewing.
   */
  total_atc?: number;
  /**
   * Number of products clicks divided by Number of video views.
   */
  ctr?: number;
  /**
   * Number of placed product orders from the video divided by Number of product clicks from the video.
   */
  placed_co_rate?: number;
  /**
   * Number of confirmed product orders from the video divided by Number of product clicks from the video.
   */
  confirmed_co_rate?: number;
  /**
   * Total placed sales divided by Total placed orders.
   */
  placed_abs?: number;
  /**
   * Total confirmed sales divided by Total confirmed orders.
   */
  confirmed_abs?: number;
  /**
   * The placed Sales generated for every 1,000 views.
   */
  placed_gpm?: number;
  /**
   * The confirmed Sales generated for every 1,000 views.
   */
  confirmed_gpm?: number;
  /**
   * Videos with at least one product in the orange bag
   */
  video_with_products?: number;
  /**
   * Videos that generates placed revenues.
   */
  placed_revenue_generating_videos?: number;
  /**
   * Videos that generates confirmed revenues.
   */
  confirmed_revenue_generating_videos?: number;
  /**
   * Number of views from all videos.
   */
  total_views?: number;
  /**
   * Number of likes from all videos.
   */
  total_likes?: number;
  /**
   * Number of shares from all videos.
   */
  total_shares?: number;
  /**
   * Number of comments from all videos.
   */
  total_comments?: number;
  /**
   * Number of new followers from all videos.
   */
  video_new_followers?: number;
  /**
   * Data offline computation time.
   */
  data_period?: string;
}
/**
 * GetMetricTrendResponseData sub-interface for GetMetricTrendResponse
 */
export interface GetMetricTrendResponseData {
  video_total_metric_list?: GetMetricTrendVideoTotalMetric[];
}
/**
 * Response payload for get_metric_trend
 *
 * Query video data indicator trends.
 */
export type GetMetricTrendResponse = FetchResponse<GetMetricTrendResponseData>;
/**
 * Request parameters for get_overview_performance
 *
 * Get overall performance data for all post Shopee Video. There is at least a one-day delay.
 */
export interface GetOverviewPerformanceRequest {
  /**
   * Period Type. Applicable values:DayWeekMonthLast7dLast15dLast30dNote: The end date must align with the Period Type.
   */
  period_type: string;
  /**
   * The end_date format should be "YYYY-MM-DD".- For Day, Last7d, Last15d, and Last30d, the end_date must before current day.- For Week, the end_date must be Sunday and must be less than or equal to the current week.- For Month, the end_date must be the end of the month and must be less than or equal to the current month.
   */
  end_date: string;
}
/**
 * GetOverviewPerformanceSalesTrend sub-interface for GetOverviewPerformanceKeyMetric
 */
export interface GetOverviewPerformanceSalesTrend {
  /**
   * Time bucket formatted as YYYY-MM-DD or YYYY-MM-DD HH:00.
   */
  date_time?: string;
  /**
   * Value of placed orders in this time bucket.
   */
  placed_sales?: number;
  /**
   * Value of confirmed orders in this time bucket.
   */
  confirmed_sales?: number;
  /**
   * Value of placed discovery orders in this time bucket.
   */
  placed_discovery_sales?: number;
  /**
   * Value of confirmed discovery orders in this time bucket.
   */
  confirmed_discovery_sales?: number;
}
/**
 * GetOverviewPerformanceOrderTrend sub-interface for GetOverviewPerformanceKeyMetric
 */
export interface GetOverviewPerformanceOrderTrend {
  /**
   * Time bucket formatted as YYYY-MM-DD or YYYY-MM-DD HH:00.
   */
  date_time?: string;
  /**
   * Number of placed orders in this time bucket.
   */
  placed_orders?: number;
  /**
   * Number of confirmed orders in this time bucket.
   */
  confirmed_orders?: number;
  /**
   * Number of placed discovery orders in this time bucket.
   */
  placed_discovery_orders?: number;
  /**
   * Number of confirmed discovery orders in this time bucket.
   */
  confirmed_discovery_orders?: number;
}
/**
 * GetOverviewPerformanceKeyMetric sub-interface for GetOverviewPerformanceResponseData
 */
export interface GetOverviewPerformanceKeyMetric {
  /**
   * The placed value of orders from all videos in the period selected.
   */
  placed_sales?: number;
  /**
   * The confirmed value of orders from all videos in the period selected.
   */
  confirmed_sales?: number;
  /**
   * The number of placed orders from all videos in the period selected.
   */
  placed_orders?: number;
  /**
   * The number of confirmed orders from all videos in the period selected.
   */
  confirmed_orders?: number;
  /**
   * Number of item sold from placed orders in the video.
   */
  placed_item_sold?: number;
  /**
   * Number of item sold from confirmed orders in the video.
   */
  confirmed_item_sold?: number;
  /**
   * Number of viewers of the video.
   */
  total_viewers?: number;
  /**
   * Number of views for the video that lasted for more than 3 seconds.
   */
  effective_views?: number;
  /**
   * Total watch duration per video.
   */
  avg_view_duration?: number;
  /**
   * Number of placed discovery orders from all videos in the period selected.
   */
  placed_discovery_orders?: number;
  /**
   * GMV of placed discovery orders from all videos in the period selected.
   */
  placed_discovery_sales?: number;
  /**
   * Number of confirmed discovery orders from all videos in the period selected.
   */
  confirmed_discovery_orders?: number;
  /**
   * GMV of confirmed discovery orders from all videos in the period selected.
   */
  confirmed_discovery_sales?: number;
  /**
   * Number of placed conversion orders from all videos in the period selected.
   */
  placed_conversion_orders?: number;
  /**
   * GMV of placed conversion orders from all videos in the period selected.
   */
  placed_conversion_sales?: number;
  /**
   * Number of confirmed conversion orders from all videos in the period selected.
   */
  confirmed_conversion_orders?: number;
  /**
   * GMV of confirmed conversion orders from all videos in the period selected.
   */
  confirmed_conversion_sales?: number;
  /**
   * Sales trend by time bucket. Returned only when AMS Max offline is enabled for the query start date. May be null.
   */
  sales_trends?: GetOverviewPerformanceSalesTrend[];
  /**
   * Order trend by time bucket. Returned only when AMS Max offline is enabled for the query start date. May be null.
   */
  order_trends?: GetOverviewPerformanceOrderTrend[];
  /**
   * Number of times viewers added a product to their cart from a video during the selected period.
   */
  atc?: number;
}
/**
 * GetOverviewPerformanceConversion sub-interface for GetOverviewPerformanceResponseData
 */
export interface GetOverviewPerformanceConversion {
  /**
   * Number of unique buyers who placed order from the video.
   */
  placed_buyers?: number;
  /**
   * Number of unique buyers who confirmed order from the video.
   */
  confirmed_buyers?: number;
  /**
   * Number of "Add To Cart" button clicked for all products in the orange bag during video viewing.
   */
  total_atc?: number;
  /**
   * Number of products clicks divided by Number of video views.
   */
  ctr?: number;
  /**
   * Number of placed product orders from the video divided by Number of product clicks from the video.
   */
  placed_co_rate?: number;
  /**
   * Number of confirmed product orders from the video divided by Number of product clicks from the video.
   */
  confirmed_co_rate?: number;
  /**
   * Total placed sales divided by Total placed orders.
   */
  placed_abs?: number;
  /**
   * Total confirmed sales divided by Total confirmed orders.
   */
  confirmed_abs?: number;
  /**
   * The placed Sales generated for every 1,000 views.
   */
  placed_gpm?: number;
  /**
   * The confirmed Sales generated for every 1,000 views.
   */
  confirmed_gpm?: number;
  /**
   * Videos with at least one product in the orange bag.
   */
  video_with_products?: number;
  /**
   * Videos that generates placed revenues.
   */
  placed_revenue_generating_videos?: number;
  /**
   * Videos that generates confirmed revenues.
   */
  confirmed_revenue_generating_videos?: number;
}
/**
 * GetOverviewPerformanceEngagement sub-interface for GetOverviewPerformanceResponseData
 */
export interface GetOverviewPerformanceEngagement {
  /**
   * Number of views from all videos
   */
  total_views?: number;
  /**
   * Number of likes from all videos
   */
  total_likes?: number;
  /**
   * Number of shares from all videos
   */
  total_shares?: number;
  /**
   * Number of comments from all videos
   */
  total_comments?: number;
  /**
   * Number of new followers from all videos
   */
  video_new_followers?: number;
}
/**
 * GetOverviewPerformanceResponseData sub-interface for GetOverviewPerformanceResponse
 */
export interface GetOverviewPerformanceResponseData {
  key_metric?: GetOverviewPerformanceKeyMetric;
  conversion?: GetOverviewPerformanceConversion;
  engagement?: GetOverviewPerformanceEngagement;
  /**
   * Data offline computation time.
   */
  fetched_date_range?: string;
}
/**
 * Response payload for get_overview_performance
 *
 * Get overall performance data for all post Shopee Video. There is at least a one-day delay.
 */
export type GetOverviewPerformanceResponse = FetchResponse<GetOverviewPerformanceResponseData>;
/**
 * Request parameters for get_prodcut_performance_list
 *
 * Get specific performance data for products linked with Shopee Video. There is at least a one-day delay.
 */
export interface GetProdcutPerformanceListRequest {
  /**
   * The start index of request. Starting from 1.
   */
  page_no: number;
  /**
   * The number of item returned by this request. Max is 20.
   */
  page_size: number;
  /**
   * Period Type. Applicable values:DayWeekMonthLast7dLast15dLast30dNote: The end date must align with the Period Type.
   */
  period_type: string;
  /**
   * The end_date format should be "YYYY-MM-DD".- For Day, Last7d, Last15d, and Last30d, the end_date must before current day.- For Week, the end_date must be Sunday and must be less than or equal to the current week.- For Month, the end_date must be the end of the month and must be less than or equal to the current month.
   */
  end_date: string;
  /**
   * Use this field to specify which field to use to sort the returned list. Available values:PlacedOrdersPlacedSalesPlacedUniqueBuyersConfirmedOrdersConfirmedSalesConfirmedUniqueBuyers
   */
  order_by: string;
  /**
   * Use this field to specify whether the returned list is sorted in ascending or descending order_by. Available values:ascdesc
   */
  sort: string;
  /**
   * Shopee's unique identifier for an item.
   */
  item_id?: number;
  /**
   * Search by product name.
   */
  item_name?: string;
}
/**
 * GetProdcutPerformanceListList sub-interface for GetProdcutPerformanceListResponseData
 */
export interface GetProdcutPerformanceListList {
  /**
   * Shopee's unique identifier for a shop.
   */
  shop_id?: number;
  /**
   * Shopee's unique identifier for an item.
   */
  item_id?: number;
  /**
   * Name of the item.
   */
  name?: string;
  /**
   * Cover image url of the item.
   */
  item_cover_image_url?: string;
  /**
   * Description of the item.
   */
  item_description?: string;
  /**
   * The number of placed orders for the item.
   */
  placed_orders?: number;
  /**
   * The number of confirmed orders for the item.
   */
  confirmed_orders?: number;
  /**
   * The placed value of orders for the item.
   */
  placed_sales?: number;
  /**
   * The confirmed value of orders for the item.
   */
  confirmed_sales?: number;
  /**
   * Number of unique buyers who placed order for the item.
   */
  placed_unique_buyers?: number;
  /**
   * Number of unique buyers who confirmed order for the item.
   */
  confirmed_unique_buyers?: number;
  /**
   * Data Date Range.
   */
  fetched_date_range?: string;
}
/**
 * GetProdcutPerformanceListResponseData sub-interface for GetProdcutPerformanceListResponse
 */
export interface GetProdcutPerformanceListResponseData {
  /**
   * The total count of product that match the condition.
   */
  total_count?: number;
  /**
   * This is to indicate whether the video list is more than one page. If this value is true, you may want to continue to check next page to retrieve the rest of data.
   */
  has_more?: boolean;
  /**
   * The list of product that match the condition.
   */
  list?: GetProdcutPerformanceListList[];
}
/**
 * Response payload for get_prodcut_performance_list
 *
 * Get specific performance data for products linked with Shopee Video. There is at least a one-day delay.
 */
export type GetProdcutPerformanceListResponse =
  FetchResponse<GetProdcutPerformanceListResponseData>;
/**
 * Request parameters for get_product_page_video_eligibility
 *
 * Check whether the authorized shop can remove an affiliate video from its product detail pages (PDPs) or undo a removal. This check does not change the video's status. A successful check can return is_eligible=false. See reason_code and reason_message for details.
 */
export interface GetProductPageVideoEligibilityRequest {
  /**
   * Required query parameter. Use the positive shop ID linked to the authorized user.
   */
  shop_id: number;
  /**
   * Encoded video ID from get_affiliate_pdp_video_list. Pass it unchanged without leading or trailing spaces.
   */
  post_id: string;
  /**
   * Use remove to hide the video from this shop’s product pages or undo_remove to undo its removal. You cannot select individual products.
   */
  action: string;
}
/**
 * GetProductPageVideoEligibilityResponseData sub-interface for GetProductPageVideoEligibilityResponse
 */
export interface GetProductPageVideoEligibilityResponseData {
  /**
   * Encoded video ID from the request.
   */
  post_id?: string;
  /**
   * Requested action, either remove or undo_remove.
   */
  action?: string;
  /**
   * Current status for this shop. available means the shop has not removed the video. removed means the shop has removed it. Availability does not guarantee display.
   */
  product_page_display_status?: string;
  /**
   * Distinct IDs of all products currently linked to this video in the authorized shop.
   */
  item_id_list?: number[];
  /**
   * True if the action can be performed now. False is a successful check with a reason, not a request failure.
   */
  is_eligible?: boolean;
  /**
   * Empty when eligible. already_removed means remove was requested for a removed video. not_removed means undo_remove was requested for an available video. video_not_eligible means the video is no longer a candidate or failed the eligibility check.
   */
  reason_code?: string;
  /**
   * Empty when eligible. Otherwise one of the following messages is returned. The video has already been removed. / The video has not been removed. / The video is no longer a PDP candidate. / The video is not eligible for this action.
   */
  reason_message?: string;
}
/**
 * Response payload for get_product_page_video_eligibility
 *
 * Check whether the authorized shop can remove an affiliate video from its product detail pages (PDPs) or undo a removal. This check does not change the video's status. A successful check can return is_eligible=false. See reason_code and reason_message for details.
 */
export type GetProductPageVideoEligibilityResponse =
  FetchResponse<GetProductPageVideoEligibilityResponseData>;
/**
 * Request parameters for get_user_demographics
 *
 * Get user demographics data to better understand the types of viewers that watch your Shopee Video.
 */
export type GetUserDemographicsRequest = Record<string, never>;
/**
 * GetUserDemographicsResponseData sub-interface for GetUserDemographicsResponse
 */
export interface GetUserDemographicsResponseData {
  /**
   * The age distribution of your viewers.Note: The type of age is a map. The key is an enumerated value corresponding to an age range: -1: Unknown1: 18-24 years old2: 25-34 years old3: 35-44 years old4: 45+ years oldThe value is the number of viewers in each age group.
   */
  age?: any;
  /**
   * The gender distribution of your viewers.Note: The type of gender is a map. The key is one of: MaleFemalePredicted MalePredicted FemaleThe value is the number of viewers for each gender type.
   */
  gender?: any;
  /**
   * The geographic distribution of your viewers. Note: The type of location is a map. The key is top 10 city, and the value is the number of viewers in each city.
   */
  location?: any;
  /**
   * The distribution of viewers based on whether they follow your Shopee Video profile.Note: The type of identity is a map. The key is either "follow" or "unfollow", indicating followers and non-followers respectively, and the value is number of page views generated by each group.
   */
  identity?: any;
  /**
   * The distribution of video views across different hours of the day.Note: The type of activity is a map. The key is the hour of the day (ranging from 0 to 23), and the value is the number of video views generated during that specific hour.
   */
  activity?: any;
  /**
   * The types of videos that your viewer is most interested in.Note: The type of content is a map. The key is top 10 content category, and the value is the number of video views corresponding to that content category.
   */
  content?: any;
  /**
   * The types of products that your viewers is most interested in.Note: The type of shopping is a map. The key is top 10 product category, and the value is the number of video views corresponding to that product category.
   */
  shopping?: any;
}
/**
 * Response payload for get_user_demographics
 *
 * Get user demographics data to better understand the types of viewers that watch your Shopee Video.
 */
export type GetUserDemographicsResponse = FetchResponse<GetUserDemographicsResponseData>;
/**
 * Request parameters for get_video_detail
 *
 * Get the detail information of video.
 */
export interface GetVideoDetailRequest {
  /**
   * You can only select one from video_upload_id and post_id: - If you want to get detail information of video with draft status, please pass video_upload_id.- If you want to get detail information of video with post status, please pass post_id.
   */
  video_upload_id?: string;
  /**
   * You can only select one from video_upload_id and post_id: - If you want to get detail information of video with draft status, please pass video_upload_id.- If you want to get detail information of video with post status, please pass post_id.
   */
  post_id?: string;
}
/**
 * GetVideoDetailItem sub-interface for GetVideoDetailResponseData
 */
export interface GetVideoDetailItem {
  /**
   * Shopee's unique identifier for a shop of the item.
   */
  shop_id?: string;
  /**
   * Shopee's unique identifier for an item.
   */
  item_id?: string;
  /**
   * Name of the item.
   */
  item_name?: string;
  /**
   * Name of the item displayed on Shopee Video (max 255 characters).
   */
  custom_item_name?: string;
  /**
   * Cover image url of the item.
   */
  item_cover_image_url?: string;
  /**
   * Min price of the item.
   */
  min_price?: number;
  /**
   * Max price of the item.
   */
  max_price?: number;
  /**
   * Stock of the item.
   */
  stock?: number;
}
/**
 * GetVideoDetailAllowInfo sub-interface for GetVideoDetailResponseData
 */
export interface GetVideoDetailAllowInfo {
  /**
   * Whether allow stitch.
   */
  allow_stitch?: boolean;
  /**
   * Whether allow duet.
   */
  allow_duet?: boolean;
}
/**
 * GetVideoDetailScheduledInfo sub-interface for GetVideoDetailResponseData
 */
export interface GetVideoDetailScheduledInfo {
  /**
   * Whether post it to Shopee Video at scheduled time.
   */
  scheduled_post?: boolean;
  /**
   * Scheduled post time, millisecond timestamp.
   */
  scheduled_post_time?: Date | number;
}
/**
 * GetVideoDetailResponseData sub-interface for GetVideoDetailResponse
 */
export interface GetVideoDetailResponseData {
  /**
   * ID of uploaded video.
   */
  video_upload_id?: string;
  /**
   * The unique identifier for post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  post_id?: string;
  /**
   * The time when the video post to Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  post_time?: Date | number;
  /**
   * Video play url.
   */
  video_url?: string;
  /**
   * Video current status. Applicable values:200: DRAFT300: POSTED400: DELETED500: SCHEDULED600: SCHEDULED_FAILED
   */
  status?: number;
  /**
   * Cover image url of the Shopee Video.
   */
  cover_image_url?: string;
  /**
   * Description of the Shopee Video.
   */
  caption?: string;
  /**
   * Video duration time in millisecond.
   */
  duration?: number;
  /**
   * View count of post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  views?: number;
  /**
   * Like count of post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  likes?: number;
  /**
   * Comment count the post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  comments?: number;
  /**
   * Whether there is video metric data.
   */
  has_performance?: boolean;
  /**
   * List of products linked with the Shopee Video.
   */
  item_list?: GetVideoDetailItem[];
  /**
   * Whether allow stitch and duet.
   */
  allow_info?: GetVideoDetailAllowInfo;
  /**
   * When scheduled_post is true, scheduled_post_time must not empty.When scheduled_post is false, scheduled_post_time must empty.
   */
  scheduled_info?: GetVideoDetailScheduledInfo;
  /**
   * The lasted update time the video.
   */
  update_time?: Date | number;
  aigc_label?: boolean;
}
/**
 * Response payload for get_video_detail
 *
 * Get the detail information of video.
 */
export type GetVideoDetailResponse = FetchResponse<GetVideoDetailResponseData>;
/**
 * Request parameters for get_video_detail_audience_distribution
 *
 * Get detailed audience distribution data for individual post Shopee Video. There is at least a one-day delay.
 */
export interface GetVideoDetailAudienceDistributionRequest {
  /**
   * A unique identifier for Shopee videos.
   */
  post_id: string;
}
/**
 * GetVideoDetailAudienceDistributionResponseData sub-interface for GetVideoDetailAudienceDistributionResponse
 */
export interface GetVideoDetailAudienceDistributionResponseData {
  /**
   * The age distribution of your viewers.Note: The type of age is a map. The key is an enumerated value corresponding to an age range: -1: Unknown1: 18-24 years old2: 25-34 years old3: 35-44 years old4: 45+ years oldThe value is the number of viewers in each age group.
   */
  age?: any;
  /**
   * The gender distribution of your viewers.Note: The type of gender is a map. The key is one of: malefemalepredictedMalepredictedFemaleunknownThe value is the number of viewers for each gender type.
   */
  gender?: any;
  /**
   * The geographic distribution of your viewers. Note: The type of location is a map. The key is top 10 city, and the value is the number of viewers in each city.
   */
  location?: any;
  /**
   * The distribution of viewers based on whether they follow your Shopee Video profile.Note: The type of identity is a map. The key is one of: 0: Non-follower1: FollowerThe value is number of user views generated by each group.
   */
  identity?: any;
  /**
   * The distribution of video views across different hours of the day.Note: The type of activity is a map. The key is the hour of the day (ranging from 0 to 23), and the value is the number of video views generated during that specific hour.
   */
  activity?: any;
  /**
   * The types of videos that your viewer is most interested in.Note: The type of content is a map. The key is content category, and the value is the number of video views corresponding to that content category.
   */
  content?: any;
  /**
   * The types of products that your viewers is most interested in.Note: The type of shopping is a map. The key is product category, and the value is the number of video views corresponding to that product category.
   */
  shopping?: any;
}
/**
 * Response payload for get_video_detail_audience_distribution
 *
 * Get detailed audience distribution data for individual post Shopee Video. There is at least a one-day delay.
 */
export type GetVideoDetailAudienceDistributionResponse =
  FetchResponse<GetVideoDetailAudienceDistributionResponseData>;
/**
 * Request parameters for get_video_detail_metric_trend
 *
 * Get detailed metric trend data for individual post Shopee Video. There is at least a one-day delay.
 */
export interface GetVideoDetailMetricTrendRequest {
  /**
   * A unique identifier for Shopee videos.
   */
  post_id: string;
  /**
   * The name of metric that require obtaining trend data. Applicable values: Views, Likes, Comments, Shares, FollowersGrowth, PlacedOrders, PlacedSales, UniqueBuyers, ConversionRate, SoldItems, SalesPerOrder, SalesPerBuyer
   */
  metric_name: string;
}
/**
 * GetVideoDetailMetricTrendResponseData sub-interface for GetVideoDetailMetricTrendResponse
 */
export interface GetVideoDetailMetricTrendResponseData {
  /**
   * The type of metric_trend is a map. The key is date (in millisecond timestamp format), and the value is the number corresponding to metric.
   */
  metric_trend?: any;
}
/**
 * Response payload for get_video_detail_metric_trend
 *
 * Get detailed metric trend data for individual post Shopee Video. There is at least a one-day delay.
 */
export type GetVideoDetailMetricTrendResponse =
  FetchResponse<GetVideoDetailMetricTrendResponseData>;
/**
 * Request parameters for get_video_detail_performance
 *
 * Get detailed performance data for individual post Shopee Video. There is at least a one-day delay.
 */
export interface GetVideoDetailPerformanceRequest {
  /**
   * A unique identifier for Shopee videos.
   */
  post_id: string;
}
/**
 * GetVideoDetailPerformanceVideoInfo sub-interface for GetVideoDetailPerformanceResponseData
 */
export interface GetVideoDetailPerformanceVideoInfo {
  /**
   * A unique identifier for Shopee videos.
   */
  post_id?: string;
  /**
   * The time when the video post to Shopee Video.
   */
  post_time?: Date | number;
  /**
   * Video play url.
   */
  video_url?: string;
  /**
   * Cover image url of the Shopee Video.
   */
  cover_image_url?: string;
  /**
   * Description of the Shopee Video.
   */
  caption?: string;
  /**
   * Video duration time in millisecond.
   */
  duration?: number;
  /**
   * Number of products linked with the Shopee Video.
   */
  related_item_count?: number;
}
/**
 * GetVideoDetailPerformanceOrderTrend sub-interface for GetVideoDetailPerformanceVideoPerformance
 */
export interface GetVideoDetailPerformanceOrderTrend {
  /**
   * Reporting date in YYYY-MM-DD format.
   */
  date_time?: string;
  /**
   * Number of placed orders for the day.
   */
  placed_orders?: number;
  /**
   * Number of confirmed orders for the day.
   */
  confirmed_orders?: number;
  /**
   * Number of placed discovery orders for the day.
   */
  placed_discovery_orders?: number;
  /**
   * Number of confirmed discovery orders for the day.
   */
  confirmed_discovery_orders?: number;
}
/**
 * GetVideoDetailPerformanceSalesTrend sub-interface for GetVideoDetailPerformanceVideoPerformance
 */
export interface GetVideoDetailPerformanceSalesTrend {
  /**
   * Reporting date in YYYY-MM-DD format.
   */
  date_time?: string;
  /**
   * Value of placed orders for the day.
   */
  placed_sales?: number;
  /**
   * Value of confirmed orders for the day.
   */
  confirmed_sales?: number;
  /**
   * Value of placed discovery orders for the day.
   */
  placed_discovery_sales?: number;
  /**
   * Value of confirmed discovery orders for the day.
   */
  confirmed_discovery_sales?: number;
}
/**
 * GetVideoDetailPerformanceVideoPerformance sub-interface for GetVideoDetailPerformanceResponseData
 */
export interface GetVideoDetailPerformanceVideoPerformance {
  /**
   * Amount of views from the video.
   */
  views?: number;
  /**
   * Total likes from the video.
   */
  likes?: number;
  /**
   * Total comments from the video.
   */
  comments?: number;
  /**
   * Total shares from the video.
   */
  shares?: number;
  /**
   * Amount of new followers from the Video.
   */
  followers_growth?: number;
  /**
   * Amount of product orders from the video.
   */
  placed_orders?: number;
  /**
   * Amount of product sales from the video.
   */
  placed_sales?: number;
  /**
   * Buyers of the products in the video.
   */
  unique_buyers?: number;
  /**
   * Amount of products sold from the video/amount of views from the video.
   */
  conversion_rate?: number;
  /**
   * Amount of products sold from the video.
   */
  sold_items?: number;
  /**
   * The product click value of orders for item.
   */
  product_clicks?: number;
  /**
   * The product click rate value of orders for item.
   */
  product_click_rate?: number;
  /**
   * Amount of product sales from the video/amount of product orders from the video.
   */
  sales_per_order?: number;
  /**
   * Amount of product sales from the video/amount of buyers from the video.
   */
  sales_per_buyer?: number;
  /**
   * Daily order counts for the video over the latest 30-day reporting period. May be null.
   */
  order_trends?: GetVideoDetailPerformanceOrderTrend[];
  /**
   * Daily sales for the video over the latest 30-day reporting period. May be null.
   */
  sales_trends?: GetVideoDetailPerformanceSalesTrend[];
}
/**
 * GetVideoDetailPerformanceResponseData sub-interface for GetVideoDetailPerformanceResponse
 */
export interface GetVideoDetailPerformanceResponseData {
  /**
   * Video post detail informations you are querying.
   */
  video_info?: GetVideoDetailPerformanceVideoInfo;
  /**
   * Overall performance data of the video you are querying.
   */
  video_performance?: GetVideoDetailPerformanceVideoPerformance;
}
/**
 * Response payload for get_video_detail_performance
 *
 * Get detailed performance data for individual post Shopee Video. There is at least a one-day delay.
 */
export type GetVideoDetailPerformanceResponse =
  FetchResponse<GetVideoDetailPerformanceResponseData>;
/**
 * Request parameters for get_video_detail_product_performance
 *
 * Get performance data for products linked with individual post Shopee Video. There is at least a one-day delay.
 */
export interface GetVideoDetailProductPerformanceRequest {
  /**
   * The start index of request. Starting from 1.
   */
  page_no: number;
  /**
   * The number of item returned by this request. Max is 20.
   */
  page_size: number;
  /**
   * The unique identifier for post Shopee Video.
   */
  post_id: string;
  /**
   * Shopee's unique identifier for an item.
   */
  item_id?: number;
  /**
   * Name of the item.
   */
  item_name?: string;
}
/**
 * GetVideoDetailProductPerformanceList sub-interface for GetVideoDetailProductPerformanceResponseData
 */
export interface GetVideoDetailProductPerformanceList {
  /**
   * Shopee's unique identifier for a shop.
   */
  shop_id?: string;
  /**
   * Shopee's unique identifier for an item.
   */
  item_id?: string;
  /**
   * Name of the item.
   */
  item_name?: string;
  /**
   * Cover image url of the item.
   */
  item_cover_image_url?: string;
  /**
   * Description of the item.
   */
  item_description?: string;
  /**
   * Like count the post Shopee Video.
   */
  likes?: number;
  /**
   * Comment count the post Shopee Video.
   */
  comments?: number;
  /**
   * Amount of product orders from the video.
   */
  placed_orders?: number;
  /**
   * Amount of product sales from the video.
   */
  placed_sales?: number;
  /**
   * Buyers of the product in the video.
   */
  unique_buyers?: number;
  /**
   * Amount of products sold from the video.
   */
  sold_items?: number;
  /**
   * Amount of product clicks from the video.
   */
  product_clicks?: number;
  /**
   * Amount of product clicks from the video/Product view from video.
   */
  product_click_rate?: number;
  /**
   * Amount of products sold from the video/amount of views from the video.
   */
  conversion_rate?: number;
  /**
   * Amount of product sales from the video/amount of product orders from the video.
   */
  sales_per_order?: number;
  /**
   * Amount of product sales from the video/amount of buyers from the video.
   */
  sales_per_buyer?: number;
}
/**
 * GetVideoDetailProductPerformanceResponseData sub-interface for GetVideoDetailProductPerformanceResponse
 */
export interface GetVideoDetailProductPerformanceResponseData {
  /**
   * The list of item that match the condition.
   */
  list?: GetVideoDetailProductPerformanceList[];
  /**
   * The total count of video that match the condition.
   */
  total_count?: number;
  /**
   * This is to indicate whether the video list is more than one page. If this value is true, you may want to continue to check next page to retrieve the rest of data.
   */
  has_more?: boolean;
}
/**
 * Response payload for get_video_detail_product_performance
 *
 * Get performance data for products linked with individual post Shopee Video. There is at least a one-day delay.
 */
export type GetVideoDetailProductPerformanceResponse =
  FetchResponse<GetVideoDetailProductPerformanceResponseData>;
/**
 * Request parameters for get_video_list
 *
 * Get the list of video in draft status or video already post to Shopee Video.
 */
export interface GetVideoListRequest {
  /**
   * The start index of request. Starting from 1.
   */
  page_no: number;
  /**
   * The number of affiliate returned by this request, Max is 20.
   */
  page_size: number;
  /**
   * Search tpye for video in draft status or video already post to Shopee Video.1: draft2: post
   */
  list_type: number[];
}
/**
 * GetVideoListItem sub-interface for GetVideoListList
 */
export interface GetVideoListItem {
  /**
   * Shopee's unique identifier for a shop of the item.
   */
  shop_id?: number;
  /**
   * Shopee's unique identifier for an item.
   */
  item_id?: number;
  /**
   * Name of the item.
   */
  item_name?: string;
  /**
   * Name of the item displayed on Shopee Video (max 255 characters).
   */
  custom_item_name?: string;
  /**
   * Cover image url of the item.
   */
  item_cover_image_url?: string;
  /**
   * Min price of the item.
   */
  min_price?: number;
  /**
   * Max price of the item.
   */
  max_price?: number;
  /**
   * Stock of the item.
   */
  stock?: number;
}
/**
 * GetVideoListAllowInfo sub-interface for GetVideoListList
 */
export interface GetVideoListAllowInfo {
  /**
   * Whether allow stitch.
   */
  allow_stitch?: boolean;
  /**
   * Whether allow duet.
   */
  allow_duet?: boolean;
}
/**
 * GetVideoListScheduledInfo sub-interface for GetVideoListList
 */
export interface GetVideoListScheduledInfo {
  /**
   * Whether post it to Shopee Video at scheduled time.
   */
  scheduled_post?: boolean;
  /**
   * Scheduled post time, millisecond timestamp.
   */
  scheduled_post_time?: Date | number;
}
/**
 * GetVideoListList sub-interface for GetVideoListResponseData
 */
export interface GetVideoListList {
  /**
   * ID of uploaded video.
   */
  video_upload_id?: string;
  /**
   * The unique identifier for post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  post_id?: string;
  /**
   * The time when the video post to Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  post_time?: Date | number;
  /**
   * Video play url.
   */
  video_url?: string;
  /**
   * Video current status. Applicable values:200: DRAFT300: POSTED400: DELETED500: SCHEDULED600: SCHEDULED_FAILED
   */
  status?: number;
  /**
   * Cover image url of the Shopee Video.
   */
  cover_image_url?: string;
  /**
   * Description of the Shopee Video.
   */
  caption?: string;
  /**
   * Video duration time in millisecond.
   */
  duration?: number;
  /**
   * View count of post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  views?: number;
  /**
   * Like count the post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  likes?: number;
  /**
   * Comment count the post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  comments?: number;
  /**
   * Whether there is video metric data.
   */
  has_performance?: boolean;
  /**
   * List of products linked with the Shopee Video.
   */
  item_list?: GetVideoListItem[];
  /**
   * Whether allow stitch and duet.
   */
  allow_info?: GetVideoListAllowInfo;
  /**
   * When scheduled_post is true, scheduled_post_time must not empty.When scheduled_post is false, scheduled_post_time must empty.
   */
  scheduled_info?: GetVideoListScheduledInfo;
  /**
   * The lasted update time the video.
   */
  update_time?: Date | number;
}
/**
 * GetVideoListResponseData sub-interface for GetVideoListResponse
 */
export interface GetVideoListResponseData {
  /**
   * The total count of video that match the condition.
   */
  total_count?: number;
  /**
   * This is to indicate whether the video list is more than one page. If this value is true, you may want to continue to check next page to retrieve the rest of data.
   */
  has_more?: boolean;
  /**
   * The list of video that match the condition.
   */
  list?: GetVideoListList[];
}
/**
 * Response payload for get_video_list
 *
 * Get the list of video in draft status or video already post to Shopee Video.
 */
export type GetVideoListResponse = FetchResponse<GetVideoListResponseData>;
/**
 * Request parameters for get_video_performance_list
 *
 * Get specific performance data for individual post Shopee Video. There is at least a one-day delay.
 */
export interface GetVideoPerformanceListRequest {
  /**
   * The start index of request. Starting from 1.
   */
  page_no: number;
  /**
   * The number of video returned by this request. Max is 20.
   */
  page_size: number;
  /**
   * Period Type. Applicable values:DayWeekMonthLast7dLast15dLast30dNote: The end date must align with the Period Type.
   */
  period_type: string;
  /**
   * The end_date format should be "YYYY-MM-DD".- For Day, Last7d, Last15d, and Last30d, the end_date must before current day.- For Week, the end_date must be Sunday and must be less than or equal to the current week.- For Month, the end_date must be the end of the month and must be less than or equal to the current month.
   */
  end_date: string;
  /**
   * Description of the Shopee Video.
   */
  caption?: string;
  /**
   * Use this field to specify which field to use to sort the returned list. Available values:ViewsLikesCommentsAvgViewsDuration
   */
  order_by: string;
  /**
   * Use this field to specify whether the returned list is sorted in ascending or descending order_by. Available values:ascdesc
   */
  sort: string;
}
/**
 * GetVideoPerformanceListList sub-interface for GetVideoPerformanceListResponseData
 */
export interface GetVideoPerformanceListList {
  /**
   * ID of uploaded video.
   */
  video_upload_id?: string;
  /**
   * The unique identifier for post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  post_id?: string;
  /**
   * The time when the video post to Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  post_time?: Date | number;
  /**
   * Video play url.
   */
  video_url?: string;
  /**
   * Video current status. Applicable values:300: POSTED400: DELETED
   */
  status?: number;
  /**
   * Cover image url of the Shopee Video.
   */
  cover_image_url?: string;
  /**
   * Description of the Shopee Video.
   */
  caption?: string;
  /**
   * Video duration time in millisecond.
   */
  duration?: string;
  /**
   * View count of post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  views?: number;
  /**
   * Like count the post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  likes?: number;
  /**
   * Comment count the post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  comments?: number;
  /**
   * Share count the post Shopee Video. Only have value when the video status is 300 (POSTED).
   */
  shares?: number;
  /**
   * Total watch duration per video.
   */
  avg_views_duration?: number;
  /**
   * Video completion rate.
   */
  completion_rate?: number;
  /**
   * The number of placed orders for the video.
   */
  placed_orders?: number;
  /**
   * The number of confirmed orders for the video.
   */
  confirmed_orders?: number;
  /**
   * The placed value of orders for the video.
   */
  placed_sales?: number;
  /**
   * The confirmed value of orders for the video.
   */
  confirmed_sales?: number;
  /**
   * Number of item sold from placed orders in the video.
   */
  placed_item_sold?: number;
  /**
   * Number of item sold from confirmed orders in the video.
   */
  confirmed_item_sold?: number;
  /**
   * Data Date Range.
   */
  fetched_date_range?: string;
  /**
   * Post content type. 0 = video, 1 = image post (one or more images).
   */
  post_type?: number;
}
/**
 * GetVideoPerformanceListResponseData sub-interface for GetVideoPerformanceListResponse
 */
export interface GetVideoPerformanceListResponseData {
  /**
   * The total count of video that match the condition.
   */
  total_count?: number;
  /**
   * This is to indicate whether the video list is more than one page. If this value is true, you may want to continue to check next page to retrieve the rest of data.
   */
  has_more?: boolean;
  /**
   * The list of video that match the condition.
   */
  list?: GetVideoPerformanceListList[];
}
/**
 * Response payload for get_video_performance_list
 *
 * Get specific performance data for individual post Shopee Video. There is at least a one-day delay.
 */
export type GetVideoPerformanceListResponse = FetchResponse<GetVideoPerformanceListResponseData>;
/**
 * Request parameters for post_video
 *
 * You need to call v2.media.init_video_upload, v2.media.upload_video_part, and v2.media.complete_video_upload to upload the video, then call the v2.video.edit_video_info API to set video post information, finally call this API to post the video to Shopee Video.
 */
export interface PostVideoRequest {
  /**
   * ID of uploaded video. Obtain from v2.media.get_video_upload_result. No more than 5.
   */
  video_upload_id_list: string[];
}
/**
 * PostVideoSuccess sub-interface for PostVideoResponseData
 */
export interface PostVideoSuccess {
  /**
   * The video_upload_id post successfully.
   */
  success_video_upload_id?: string;
  /**
   * The unique identifier for post Shopee Video.
   */
  post_id?: string;
}
/**
 * PostVideoFailure sub-interface for PostVideoResponseData
 */
export interface PostVideoFailure {
  /**
   * Failed video_upload_id.
   */
  fail_video_upload_id?: string;
  /**
   * Failed reason of the corresponding video_upload_id.
   */
  failed_reason?: string;
}
/**
 * PostVideoResponseData sub-interface for PostVideoResponse
 */
export interface PostVideoResponseData {
  /**
   * The list of video post successfully.
   */
  success_list?: PostVideoSuccess[];
  /**
   * The list of video post failed.
   */
  failure_list?: PostVideoFailure[];
}
/**
 * Response payload for post_video
 *
 * You need to call v2.media.init_video_upload, v2.media.upload_video_part, and v2.media.complete_video_upload to upload the video, then call the v2.video.edit_video_info API to set video post information, finally call this API to post the video to Shopee Video.
 */
export type PostVideoResponse = FetchResponse<PostVideoResponseData>;
/**
 * Request parameters for update_product_page_video_eligibility
 *
 * Remove an affiliate video from this shop's product detail pages (PDPs) or undo its removal. The change applies to all current and future product links in this shop. Other shops are unaffected. Undoing removal does not guarantee placement. Pass shop_id in the URL query. Send only post_id and action in a single application/json object of at most 16 KiB.
 */
export interface UpdateProductPageVideoEligibilityRequest {
  /**
   * URL query only. Use the positive shop ID linked to the authorized user. Omit shop_id from the JSON body.
   */
  shop_id: number;
  /**
   * JSON body only. Use the encoded video ID from get_affiliate_pdp_video_list unchanged, without leading or trailing spaces.
   */
  post_id: string;
  /**
   * JSON body only. Use remove to hide the video from this shop’s product pages or undo_remove to undo its removal. You cannot select individual products.
   */
  action: string;
}
/**
 * UpdateProductPageVideoEligibilityResponseData sub-interface for UpdateProductPageVideoEligibilityResponse
 */
export interface UpdateProductPageVideoEligibilityResponseData {
  /**
   * Encoded video ID from the request.
   */
  post_id?: string;
  /**
   * Requested action, either remove or undo_remove.
   */
  action?: string;
  /**
   * Status after the request. removed means the shop has removed this video. available means the shop has not removed it or has undone the removal.
   */
  product_page_display_status?: string;
  /**
   * Distinct IDs of all products currently linked to this video in the authorized shop.
   */
  item_id_list?: number[];
  /**
   * succeeded means the status changed. unchanged means the video was already in the requested state. Both are successful results.
   */
  operation_status?: string;
  /**
   * Unix timestamp in milliseconds when the status changed. For unchanged results, a repeated remove returns the original removal time if available, or 0 otherwise. A repeated undo_remove returns 0, including after a successful undo.
   */
  update_time?: number;
}
/**
 * Response payload for update_product_page_video_eligibility
 *
 * Remove an affiliate video from this shop's product detail pages (PDPs) or undo its removal. The change applies to all current and future product links in this shop. Other shops are unaffected. Undoing removal does not guarantee placement. Pass shop_id in the URL query. Send only post_id and action in a single application/json object of at most 16 KiB.
 */
export type UpdateProductPageVideoEligibilityResponse =
  FetchResponse<UpdateProductPageVideoEligibilityResponseData>;
