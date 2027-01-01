import { jest, describe, it, expect, beforeEach } from "@jest/globals";
import { ShopeeFetch } from "../../fetch.js";
import { ShopeeConfig } from "../../sdk.js";
import { ShopeeRegion } from "../../schemas/region.js";
import { VideoManager } from "../../managers/video.manager.js";

const mockFetch = jest.fn() as unknown as jest.MockedFunction<typeof ShopeeFetch.fetch>;
ShopeeFetch.fetch = mockFetch;

describe("VideoManager (Generated Tests)", () => {
  let manager: VideoManager;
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
    manager = new VideoManager(mockConfig);
  });

  describe("deleteVideo", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        video_upload_id_list: ["sg-11110199-6v8gq-mgbni6rb44qz04"],
        post_id_list: ["YwOo_gZqCACXbM0UAAAAAA=="],
      };
      const exampleResponse = {
        success_list: [
          {
            success_video_upload_id: "test_string",
            success_post_id: "test_string",
          },
        ],
        failure_list: [
          {
            fail_video_upload_id: "test_string",
            fail_post_id: "test_string",
            failed_reason: "test_string",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.deleteVideo(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/delete_video", {
        method: "POST",
        auth: "user",
        body: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("editVideoInfo", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        video_upload_list: [
          {
            video_upload_id: "sg-11110199-6v99e-mgezdwct5eyya0",
            caption: "this is a test video",
            cover_image_url:
              "https://down-sg.img.susercontent.com/sg-11110199-6v99e-mgezdwct5eyya0_pack_v1_1000001_1",
            item_info: [
              {
                item_id: 2,
                custom_item_name: "item display name",
              },
            ],
            allow_info: {
              allow_duet: true,
              allow_stitch: true,
            },
            scheduled_info: {
              scheduled_post: true,
              scheduled_post_time: 1761734929450,
            },
            aigc_label: true,
          },
        ],
      };
      const exampleResponse = {
        success_list: ["sg-11110199-6v99e-mgezdwct5eyya0"],
        failure_list: [
          {
            fail_video_upload_id: "sg-11110199-6v99e-mgezdwct5eyya0",
            failed_reason: "can not edit video info,please retry",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.editVideoInfo(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/edit_video_info", {
        method: "POST",
        auth: "user",
        body: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getAffiliatePdpVideoList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        shop_id: 123,
        page_no: 1,
        page_size: 10,
        video_list_type: ["product_page_videos"],
        post_time_start: 1701200000000,
        post_time_end: 1701300000000,
        order_type: "placed_order",
        item_id: 8,
        item_name: "Running shoes",
        user_name: "Ann",
      };
      const exampleResponse = {
        total_count: 1,
        has_more: false,
        list: [
          {
            post_id: "YwOo_gZqCACXbM0UAAAAAA==",
            caption: "Running shoes for everyday training",
            cover_image_url: "https://cf.shopee.sg/file/example-cover",
            post_time: "1701234567890",
            duration: 4567,
            views: 320,
            likes: 21,
            placed_orders: 5,
            confirmed_orders: 4,
            placed_sales: 98.7,
            confirmed_sales: 75.25,
            related_item_count: 1,
            affiliate_info: {
              user_id: 349006999,
              affiliate_name: "Ann",
              affiliate_avatar: "https://cf.shopee.sg/file/example-avatar",
            },
            item_list: [
              {
                shop_id: 123,
                item_id: 8,
                item_name: "Running shoes",
                item_cover_image_url: "https://cf.shopee.sg/file/example-shoes",
              },
            ],
            grass_date: "2024-12-11",
            metrics_source: "candidate_snapshot",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getAffiliatePdpVideoList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_affiliate_pdp_video_list", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getCoverList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        video_upload_id: "test_string",
      };
      const exampleResponse = {
        image_url_list: [
          "https:",
          "",
          "down-sg.img.susercontent.com",
          "sg-11110199-6v99e-mgezdwct5eyya0_pack_v1_1000001_1",
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getCoverList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_cover_list", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getEligibleVideoList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        cursor: "rVd5kLrT9uF4sNw3aYx6gHp2mQz8bCe7",
        page_size: 1,
      };
      const exampleResponse = {
        next_cursor: "g3Kt6Vn2sQj8Bx9HaYc4Df7WeLp5Rm1Z",
        has_next_page: true,
        list: [
          {
            video_upload_id: "id-11110201-6ko2m-mczrffx878mba3",
            post_id: "YwOo_gZqCACXbM0UAAAAAA==",
            post_time: 1761188662147,
            video_url:
              "https://down-bs-id.vod.susercontent.com/c3/50007225/201/A3oxONdWALgpg8thEbEBACc.mp4",
            cover_image_url:
              "https://down-sp-id.vod.susercontent.com/c3/50007225/201/A3oyOUXSAFAbg8thIfYBBgAn.jpg",
            caption: "How to pack a travel bag",
            duration: 6866,
            views: 128,
            likes: 12,
            comments: 0,
            item_list: [
              {
                shop_id: 123456789,
                item_id: 2345678901,
                item_name: "Travel bag",
                item_cover_image_url:
                  "https://down-id.img.susercontent.com/file/id-11134207-7r98o-example",
                min_price: 125000,
                max_price: 149000,
                stock: 36,
              },
            ],
            allow_info: {
              allow_stitch: true,
              allow_duet: false,
            },
            update_time: 1761188662147,
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getEligibleVideoList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_eligible_video_list", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
        timestampPaths: ["response.list.post_time", "response.list.update_time"],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getMetricTrend", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        period_type: "Week",
        end_date: "2025-09-21",
      };
      const exampleResponse = {
        video_total_metric_list: [
          {
            placed_sales: 2.2,
            confirmed_sales: 2,
            placed_orders: 2,
            confirmed_orders: 2,
            placed_item_sold: 3,
            confirmed_item_sold: 3,
            total_viewers: 3,
            effective_views: 3,
            avg_view_duration: 2,
            placed_buyers: 2,
            confirmed_buyers: 2,
            total_atc: 2,
            ctr: 2.1,
            placed_co_rate: 2.1,
            confirmed_co_rate: 2.1,
            placed_abs: 2.1,
            confirmed_abs: 2.1,
            placed_gpm: 2.1,
            confirmed_gpm: 2.1,
            video_with_products: 1,
            placed_revenue_generating_videos: 1,
            confirmed_revenue_generating_videos: 1,
            total_views: 1,
            total_likes: 1,
            total_shares: 1,
            total_comments: 1,
            video_new_followers: 1,
            data_period: "2025-10-29",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getMetricTrend(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_metric_trend", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getOverviewPerformance", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        period_type: "Month",
        end_date: "2025-09-30",
      };
      const exampleResponse = {
        key_metric: {
          placed_sales: 1,
          confirmed_sales: 1,
          placed_orders: 2,
          confirmed_orders: 2,
          placed_item_sold: 3,
          confirmed_item_sold: 3,
          total_viewers: 4,
          effective_views: 4,
          avg_view_duration: 5,
          placed_discovery_orders: 5,
          placed_discovery_sales: 1,
          confirmed_discovery_orders: 6,
          confirmed_discovery_sales: 1,
          placed_conversion_orders: 6,
          placed_conversion_sales: 1,
          confirmed_conversion_orders: 7,
          confirmed_conversion_sales: 1,
          sales_trends: [
            {
              date_time: "2026-06-16",
              placed_sales: 1,
              confirmed_sales: 1,
              placed_discovery_sales: 1,
              confirmed_discovery_sales: 1,
            },
          ],
          order_trends: [
            {
              date_time: "2026-06-16",
              placed_orders: 1,
              confirmed_orders: 1,
              placed_discovery_orders: 1,
              confirmed_discovery_orders: 1,
            },
          ],
          atc: 2,
        },
        conversion: {
          placed_buyers: 2,
          confirmed_buyers: 2,
          total_atc: 2,
          ctr: 3,
          placed_co_rate: 1,
          confirmed_co_rate: 1,
          placed_abs: 1,
          confirmed_abs: 2,
          placed_gpm: 3,
          confirmed_gpm: 4,
          video_with_products: 2,
          placed_revenue_generating_videos: 1,
          confirmed_revenue_generating_videos: 1,
        },
        engagement: {
          total_views: 1,
          total_likes: 1,
          total_shares: 1,
          total_comments: 1,
          video_new_followers: 1,
        },
        fetched_date_range: "2025-02-28",
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getOverviewPerformance(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_overview_performance", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getProdcutPerformanceList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        page_no: 1,
        page_size: 10,
        period_type: "Last7d",
        end_date: "2025-10-30",
        order_by: "PlacedOrders",
        sort: "desc",
        item_id: 1,
        item_name: "test item name",
      };
      const exampleResponse = {
        total_count: 123,
        has_more: true,
        list: [
          {
            shop_id: 1,
            item_id: 1,
            name: "test item name",
            item_cover_image_url: "test_string",
            item_description: "desc",
            placed_orders: 1,
            confirmed_orders: 1,
            placed_sales: 1,
            confirmed_sales: 1,
            placed_unique_buyers: 1,
            confirmed_unique_buyers: 1,
            fetched_date_range: "2025-10-30",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getProdcutPerformanceList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_prodcut_performance_list", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getProductPageVideoEligibility", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        shop_id: 123,
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
        action: "remove",
      };
      const exampleResponse = {
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
        action: "remove",
        product_page_display_status: "available",
        item_id_list: [8],
        is_eligible: true,
        reason_code: "test_string",
        reason_message: "test_string",
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getProductPageVideoEligibility(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(
        mockConfig,
        "/video/get_product_page_video_eligibility",
        {
          method: "GET",
          auth: "user",
          params: exampleRequest,
        }
      );

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getUserDemographics", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {};
      const exampleResponse = {
        age: "test_string",
        gender: "test_string",
        location: "test_string",
        identity: "test_string",
        activity: "test_string",
        content: "test_string",
        shopping: "test_string",
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getUserDemographics(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_user_demographics", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getVideoDetail", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        video_upload_id: "sg-11110199-6v99e-mgezdwct5eyya0",
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
      };
      const exampleResponse = {
        video_upload_id: "id-11110201-6ko2m-mczrffx878mba3",
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
        post_time: 1761188662147,
        video_url:
          "https://down-bs-id.vod.susercontent.com/c3/50007225/201/A3oxONdWALgpg8thEbEBACc.mp4",
        status: 300,
        cover_image_url:
          "https://down-sp-id.vod.susercontent.com/c3/50007225/201/A3oyOUXSAFAbg8thIfYBBgAn.jpg",
        caption: "#tt Tt1",
        duration: 6866,
        views: 1,
        likes: 1,
        comments: 1,
        has_performance: false,
        item_list: [
          {
            shop_id: "test_string",
            item_id: "34002",
            item_name: "seller discount",
            custom_item_name: "test_string",
            item_cover_image_url: "test_string",
            min_price: 100000,
            max_price: 100000,
            stock: 10,
          },
        ],
        allow_info: {
          allow_stitch: true,
          allow_duet: true,
        },
        scheduled_info: {
          scheduled_post: true,
          scheduled_post_time: 1761734929450,
        },
        update_time: 1761188662147,
        aigc_label: true,
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getVideoDetail(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_video_detail", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
        timestampPaths: [
          "response.post_time",
          "response.scheduled_info.scheduled_post_time",
          "response.update_time",
        ],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getVideoDetailAudienceDistribution", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
      };
      const exampleResponse = {
        age: "test_string",
        gender: "test_string",
        location: "test_string",
        identity: "test_string",
        activity: "test_string",
        content: "test_string",
        shopping: "test_string",
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getVideoDetailAudienceDistribution(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(
        mockConfig,
        "/video/get_video_detail_audience_distribution",
        {
          method: "GET",
          auth: "user",
          params: exampleRequest,
        }
      );

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getVideoDetailMetricTrend", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
        metric_name: "Likes",
      };
      const exampleResponse = {
        metric_trend: "test_string",
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getVideoDetailMetricTrend(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_video_detail_metric_trend", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getVideoDetailPerformance", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
      };
      const exampleResponse = {
        video_info: {
          post_id: "YwOo_gZqCACXbM0UAAAAAA==",
          post_time: 1761188662147,
          video_url:
            "https://down-bs-id.vod.susercontent.com/c3/50007225/201/A3oxONdWALgpg8thEbEBACc.mp4",
          cover_image_url:
            "https://down-sp-id.vod.susercontent.com/c3/50007225/201/A3oyOUXSAFAbg8thIfYBBgAn.jpg",
          caption: "#tt Tt1",
          duration: 6866,
          related_item_count: 1,
        },
        video_performance: {
          views: 1,
          likes: 1,
          comments: 1,
          shares: 1,
          followers_growth: 1,
          placed_orders: 1,
          placed_sales: 1,
          unique_buyers: 1,
          conversion_rate: 1,
          sold_items: 1,
          product_clicks: 1,
          product_click_rate: 2,
          sales_per_order: 1,
          sales_per_buyer: 1,
          order_trends: [
            {
              date_time: "2025-10-23",
              placed_orders: 1,
              confirmed_orders: 1,
              placed_discovery_orders: 1,
              confirmed_discovery_orders: 1,
            },
          ],
          sales_trends: [
            {
              date_time: "2025-10-23",
              placed_sales: 1,
              confirmed_sales: 1,
              placed_discovery_sales: 1,
              confirmed_discovery_sales: 1,
            },
          ],
        },
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getVideoDetailPerformance(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_video_detail_performance", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
        timestampPaths: ["response.video_info.post_time"],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getVideoDetailProductPerformance", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        page_no: 123,
        page_size: 123,
        post_id: "test_string",
        item_id: 123,
        item_name: "test_string",
      };
      const exampleResponse = {
        list: [
          {
            shop_id: "test_string",
            item_id: "34002",
            item_name: "seller discount",
            item_cover_image_url: "test_string",
            item_description: "test_string",
            likes: 1,
            comments: 1,
            placed_orders: 1,
            placed_sales: 2,
            unique_buyers: 2,
            sold_items: 1,
            product_clicks: 1,
            product_click_rate: 1,
            conversion_rate: 1,
            sales_per_order: 2,
            sales_per_buyer: 2,
          },
        ],
        total_count: 10,
        has_more: false,
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getVideoDetailProductPerformance(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(
        mockConfig,
        "/video/get_video_detail_product_performance",
        {
          method: "GET",
          auth: "user",
          params: exampleRequest,
        }
      );

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getVideoList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        page_no: 1,
        page_size: 10,
        list_type: [1],
      };
      const exampleResponse = {
        total_count: 1,
        has_more: false,
        list: [
          {
            video_upload_id: "id-11110201-6ko2m-mczrffx878mba3",
            post_id: "YwOo_gZqCACXbM0UAAAAAA==",
            post_time: 1761188662147,
            video_url:
              "https://down-bs-id.vod.susercontent.com/c3/50007225/201/A3oxONdWALgpg8thEbEBACc.mp4",
            status: 300,
            cover_image_url:
              "https://down-sp-id.vod.susercontent.com/c3/50007225/201/A3oyOUXSAFAbg8thIfYBBgAn.jpg",
            caption: "#tt Tt1",
            duration: 6866,
            views: 1,
            likes: 1,
            comments: 1,
            has_performance: false,
            item_list: [
              {
                shop_id: 123,
                item_id: 34002,
                item_name: "seller discount",
                custom_item_name: "test_string",
                item_cover_image_url: "test_string",
                min_price: 100000,
                max_price: 100000,
                stock: 10,
              },
            ],
            allow_info: {
              allow_stitch: true,
              allow_duet: true,
            },
            scheduled_info: {
              scheduled_post: true,
              scheduled_post_time: 1761734929450,
            },
            update_time: 1761734929450,
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getVideoList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_video_list", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
        timestampPaths: [
          "response.list.post_time",
          "response.list.scheduled_info.scheduled_post_time",
          "response.list.update_time",
        ],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("getVideoPerformanceList", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        page_no: 1,
        page_size: 10,
        period_type: "Last7d",
        end_date: "2025-10-30",
        caption: "test_string",
        order_by: "Likes",
        sort: "desc",
      };
      const exampleResponse = {
        total_count: 1,
        has_more: false,
        list: [
          {
            video_upload_id: "id-11110201-6ko2m-mczrffx878mba3",
            post_id: "YwOo_gZqCACXbM0UAAAAAA==",
            post_time: 1761188662147,
            video_url:
              "https://down-bs-id.vod.susercontent.com/c3/50007225/201/A3oxONdWALgpg8thEbEBACc.mp4",
            status: 300,
            cover_image_url:
              "https://down-sp-id.vod.susercontent.com/c3/50007225/201/A3oyOUXSAFAbg8thIfYBBgAn.jpg",
            caption: "#tt Tt1",
            duration: "6866",
            views: 1,
            likes: 1,
            comments: 1,
            shares: 1,
            avg_views_duration: 1,
            completion_rate: 1,
            placed_orders: 1,
            confirmed_orders: 1,
            placed_sales: 1.2,
            confirmed_sales: 1,
            placed_item_sold: 1,
            confirmed_item_sold: 1,
            fetched_date_range: "2025-10-30",
            post_type: 0,
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.getVideoPerformanceList(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/get_video_performance_list", {
        method: "GET",
        auth: "user",
        params: exampleRequest,
        timestampPaths: ["response.list.post_time"],
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("postVideo", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        video_upload_id_list: ["sg-11110199-6v8gq-mgbni6rb44qz04"],
      };
      const exampleResponse = {
        success_list: [
          {
            success_video_upload_id: "sg-11110199-6v9an-mgfwrq9n668d44",
            post_id: "YwOo_gZqCACXbM0UAAAAAA==",
          },
        ],
        failure_list: [
          {
            fail_video_upload_id: "sg-11110199-6v9an-mgfwrq9n668d44",
            failed_reason: "can not find video info",
          },
        ],
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.postVideo(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(mockConfig, "/video/post_video", {
        method: "POST",
        auth: "user",
        body: exampleRequest,
      });

      expect(result.response).toEqual(exampleResponse);
    });
  });

  describe("updateProductPageVideoEligibility", () => {
    it("should forward the exact request options and return the response", async () => {
      const exampleRequest = {
        shop_id: 123,
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
        action: "remove",
      };
      const exampleResponse = {
        post_id: "YwOo_gZqCACXbM0UAAAAAA==",
        action: "remove",
        product_page_display_status: "removed",
        item_id_list: [8],
        operation_status: "succeeded",
        update_time: 1734000000000,
      };

      mockFetch.mockResolvedValueOnce({
        request_id: "test-request-id",
        error: "",
        message: "",
        response: exampleResponse,
      });

      const result = await manager.updateProductPageVideoEligibility(exampleRequest);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(
        mockConfig,
        "/video/update_product_page_video_eligibility",
        {
          method: "POST",
          auth: "user",
          body: exampleRequest,
        }
      );

      expect(result.response).toEqual(exampleResponse);
    });
  });
});
