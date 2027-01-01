# Changelog

## [2.19.0](https://github.com/congminh1254/shopee-sdk/compare/v2.18.0...v2.19.0) (2027-01-01)


### Features

* update Shopee schemas and override contradictory field types ([#342](https://github.com/congminh1254/shopee-sdk/issues/342)) ([446cee4](https://github.com/congminh1254/shopee-sdk/commit/446cee4ff8350ad1cff50d5e31e39da7283d6893))

## [2.18.0](https://github.com/congminh1254/shopee-sdk/compare/v2.17.0...v2.18.0) (2026-12-20)


### Features

* add product page video APIs and update livestream price and affiliate fields ([#338](https://github.com/congminh1254/shopee-sdk/issues/338)) ([bc302e5](https://github.com/congminh1254/shopee-sdk/commit/bc302e53927ef7990182e8b56543eeee07c02c4a))


### Bug Fixes

* align follow prize and livestream fixtures with updated schemas ([#336](https://github.com/congminh1254/shopee-sdk/issues/336)) ([65f790c](https://github.com/congminh1254/shopee-sdk/commit/65f790c7c0998c5ad3aa1c84696631e2b98cfe95))

## [2.17.0](https://github.com/congminh1254/shopee-sdk/compare/v2.16.0...v2.17.0) (2026-12-08)


### Features

* **fbs:** add 8 inbound request endpoints ([#334](https://github.com/congminh1254/shopee-sdk/issues/334)) ([4055763](https://github.com/congminh1254/shopee-sdk/commit/4055763dbabe5ce69529521d13b4d1c92d40c787))

## [2.16.0](https://github.com/congminh1254/shopee-sdk/compare/v2.15.0...v2.16.0) (2026-12-07)


### Features

* **order:** add download_seller_invoice_doc endpoint ([#330](https://github.com/congminh1254/shopee-sdk/issues/330)) ([b746cf8](https://github.com/congminh1254/shopee-sdk/commit/b746cf850343355e62de3d32777d67a397933b13))

## [2.15.0](https://github.com/congminh1254/shopee-sdk/compare/v2.14.1...v2.15.0) (2026-11-27)


### Features

* **ads,product:** add 5 endpoints and BCRS/VAT product schema fields ([#327](https://github.com/congminh1254/shopee-sdk/issues/327)) ([6472bc4](https://github.com/congminh1254/shopee-sdk/commit/6472bc44afee1cf8f381ac36c763780962a209d4))
* remove endpoints retired by Shopee and make schema fetch fail-safe ([#325](https://github.com/congminh1254/shopee-sdk/issues/325)) ([9113af5](https://github.com/congminh1254/shopee-sdk/commit/9113af5d9a26bb5b383628c5e1775867e5cfd33c))

## [2.14.1](https://github.com/congminh1254/shopee-sdk/compare/v2.14.0...v2.14.1) (2026-11-10)


### Bug Fixes

* **auth:** sign Merchant and Principal APIs with merchant_id / principal_id ([#318](https://github.com/congminh1254/shopee-sdk/issues/318)) ([74a8076](https://github.com/congminh1254/shopee-sdk/commit/74a80765cb8d50bc597fea230c24f8c57d91653c))

## [2.14.0](https://github.com/congminh1254/shopee-sdk/compare/v2.13.0...v2.14.0) (2026-11-06)


### Features

* opt-in timeouts, retries, hooks, pagination and richer errors ([#312](https://github.com/congminh1254/shopee-sdk/issues/312)) ([f2e7396](https://github.com/congminh1254/shopee-sdk/commit/f2e7396d9c2dae504dbe51af24b9947b673abb71))


### Bug Fixes

* export errors from main entry, honour fetch agent, coalesce token refreshes ([#309](https://github.com/congminh1254/shopee-sdk/issues/309)) ([52eada0](https://github.com/congminh1254/shopee-sdk/commit/52eada05e9967e6ebb1defc58492f079755715f7))

## [2.13.0](https://github.com/congminh1254/shopee-sdk/compare/v2.12.1...v2.13.0) (2026-11-06)


### Features

* **logistics,first-mile:** add 6 endpoints and require cnpj in generateFbsInvoices ([#307](https://github.com/congminh1254/shopee-sdk/issues/307)) ([7697551](https://github.com/congminh1254/shopee-sdk/commit/7697551679beaccd3545f6bf22250c5d9428074e))


### Bug Fixes

* **test:** make generateFbsInvoices test compatible with required cnpj ([#305](https://github.com/congminh1254/shopee-sdk/issues/305)) ([b37fed1](https://github.com/congminh1254/shopee-sdk/commit/b37fed15710cd6b16ae72d1408a5bfee5013d86c))

## [2.12.1](https://github.com/congminh1254/shopee-sdk/compare/v2.12.0...v2.12.1) (2026-11-06)


### Bug Fixes

* **storage:** restrict CustomTokenStorage file permissions ([#303](https://github.com/congminh1254/shopee-sdk/issues/303)) ([92027a1](https://github.com/congminh1254/shopee-sdk/commit/92027a1f1f140bd2dc3963d16aee2d5dec8379a1))

## [2.12.0](https://github.com/congminh1254/shopee-sdk/compare/v2.11.0...v2.12.0) (2026-10-27)


### Features

* **installation:** add receive_installation_order and validate_installation_otp_code endpoints ([#301](https://github.com/congminh1254/shopee-sdk/issues/301)) ([29aa35c](https://github.com/congminh1254/shopee-sdk/commit/29aa35cc160dda3ba01dd4942622aa4ba7c5f53a))

## [2.11.0](https://github.com/congminh1254/shopee-sdk/compare/v2.10.1...v2.11.0) (2026-10-23)


### Features

* **order:** add imei_list to order and package detail schemas ([#297](https://github.com/congminh1254/shopee-sdk/issues/297)) ([80fac38](https://github.com/congminh1254/shopee-sdk/commit/80fac38b71b372a50e4760e0fc7c7c4e0a0029c1))

## [2.10.1](https://github.com/congminh1254/shopee-sdk/compare/v2.10.0...v2.10.1) (2026-10-22)


### Bug Fixes

* **auth:** support user authentication for video and livestream ([#295](https://github.com/congminh1254/shopee-sdk/issues/295)) ([e40fac0](https://github.com/congminh1254/shopee-sdk/commit/e40fac0addce391311958dbe714f73cbbde64b44))

## [2.10.0](https://github.com/congminh1254/shopee-sdk/compare/v2.9.1...v2.10.0) (2026-10-16)


### Features

* **logistics:** add booking_sn and shipping document types to logistics schemas ([#289](https://github.com/congminh1254/shopee-sdk/issues/289)) ([ab243bf](https://github.com/congminh1254/shopee-sdk/commit/ab243bf2dad86e8a9667a76b3e034b9e2cf195e9))

## [2.9.1](https://github.com/congminh1254/shopee-sdk/compare/v2.9.0...v2.9.1) (2026-10-12)


### Bug Fixes

* normalize Buybox schema names without breaking existing callers ([#278](https://github.com/congminh1254/shopee-sdk/issues/278)) ([af25734](https://github.com/congminh1254/shopee-sdk/commit/af25734f0dbc3b7765c3bd36916b9125f55cfc7c))
* preserve schema correctness and validate generator output ([#281](https://github.com/congminh1254/shopee-sdk/issues/281)) ([e44ee13](https://github.com/congminh1254/shopee-sdk/commit/e44ee13b6d8bf4aa5597131dcd5c673c4701dba3))
* remove legacy Buybox API aliases ([#280](https://github.com/congminh1254/shopee-sdk/issues/280)) ([0a45f72](https://github.com/congminh1254/shopee-sdk/commit/0a45f72be10bd01dfc5943fc00e646674ad43454))
* use dotenv 18 CLI for sandbox scripts ([#284](https://github.com/congminh1254/shopee-sdk/issues/284)) ([0d914a5](https://github.com/congminh1254/shopee-sdk/commit/0d914a5f662efc4041c6fef578b758f6b4213f06))

## [2.9.0](https://github.com/congminh1254/shopee-sdk/compare/v2.8.0...v2.9.0) (2026-10-01)


### Features

* **payment:** add pay_per_sale field to payment schemas ([#271](https://github.com/congminh1254/shopee-sdk/issues/271)) ([fa357d4](https://github.com/congminh1254/shopee-sdk/commit/fa357d476cf803f9057f6eeb4d567abe40252194))

## [2.8.0](https://github.com/congminh1254/shopee-sdk/compare/v2.7.0...v2.8.0) (2026-09-25)


### Features

* **product:** add SSP endpoints ([#267](https://github.com/congminh1254/shopee-sdk/issues/267)) ([66a2285](https://github.com/congminh1254/shopee-sdk/commit/66a2285870fb995c879f85e27eda6c4a88ffb18f))

## [2.7.0](https://github.com/congminh1254/shopee-sdk/compare/v2.6.0...v2.7.0) (2026-09-22)


### Features

* **product:** add ssp_id and cssp_id fields to product schemas ([#264](https://github.com/congminh1254/shopee-sdk/issues/264)) ([53ffd6d](https://github.com/congminh1254/shopee-sdk/commit/53ffd6db3251503f1c6f5180c047a7c009e40ca7))

## [2.6.0](https://github.com/congminh1254/shopee-sdk/compare/v2.5.0...v2.6.0) (2026-09-18)


### Features

* **buybox:** add buybox and business insights endpoints ([#261](https://github.com/congminh1254/shopee-sdk/issues/261)) ([9aef488](https://github.com/congminh1254/shopee-sdk/commit/9aef488daf1ed28760f1bd249073d993f2d4fd46))

## [2.5.0](https://github.com/congminh1254/shopee-sdk/compare/v2.4.0...v2.5.0) (2026-09-11)


### Features

* **returns:** add shipping fee responsibility fields to return schemas ([#258](https://github.com/congminh1254/shopee-sdk/issues/258)) ([2899e37](https://github.com/congminh1254/shopee-sdk/commit/2899e3774767891707bb92a04836340a40b47e11))

## [2.4.0](https://github.com/congminh1254/shopee-sdk/compare/v2.3.0...v2.4.0) (2026-09-04)


### Features

* **video:** add aigc_label field to video schemas ([#249](https://github.com/congminh1254/shopee-sdk/issues/249)) ([bc1abe5](https://github.com/congminh1254/shopee-sdk/commit/bc1abe5e48dac5c364b080f61b0d351c82140303))

## [2.3.0](https://github.com/congminh1254/shopee-sdk/compare/v2.2.0...v2.3.0) (2026-09-01)


### Features

* **returns:** add partial quantity and refund adjustment fields to return schemas ([#243](https://github.com/congminh1254/shopee-sdk/issues/243)) ([1cb628c](https://github.com/congminh1254/shopee-sdk/commit/1cb628c4718bd9d2c9cd4da9ebe2ac06fbffb4e7))

## [2.2.0](https://github.com/congminh1254/shopee-sdk/compare/v2.1.0...v2.2.0) (2026-08-28)


### Features

* **payment:** add buyer instant fee field to escrow detail schemas ([#240](https://github.com/congminh1254/shopee-sdk/issues/240)) ([14c77ac](https://github.com/congminh1254/shopee-sdk/commit/14c77ac1f2ff122f768eb059add5634f9f3d7042))

## [2.1.0](https://github.com/congminh1254/shopee-sdk/compare/v2.0.0...v2.1.0) (2026-08-27)


### Features

* **order:** add fulfillment mapping fields to order schemas ([#238](https://github.com/congminh1254/shopee-sdk/issues/238)) ([1b01b41](https://github.com/congminh1254/shopee-sdk/commit/1b01b41a4cd47fe215a7bf83580694553bfbc503))

## [2.0.0](https://github.com/congminh1254/shopee-sdk/compare/v1.15.1...v2.0.0) (2026-08-17)


### ⚠ BREAKING CHANGES

* implement v2.0 spec-driven generator, tests, and audit overrides ([#228](https://github.com/congminh1254/shopee-sdk/issues/228))

### Features

* implement v2.0 spec-driven generator, tests, and audit overrides ([#228](https://github.com/congminh1254/shopee-sdk/issues/228)) ([6eb5b2e](https://github.com/congminh1254/shopee-sdk/commit/6eb5b2ed19f66880c14755c18a06abbea5f34926))

## [1.15.1](https://github.com/congminh1254/shopee-sdk/compare/v1.15.0...v1.15.1) (2026-08-16)


### Bug Fixes

* resolve get_escrow_detail_batch live gateway POST requirement (issue 227) on 1.x ([99800de](https://github.com/congminh1254/shopee-sdk/commit/99800de65ee275156d030e096515d19b6bd5765b))

## [1.15.0](https://github.com/congminh1254/shopee-sdk/compare/v1.14.0...v1.15.0) (2026-08-12)


### Features

* **order:** add invoice pending and status fields to schemas ([ce14502](https://github.com/congminh1254/shopee-sdk/commit/ce14502643578598dd974e9f8ed1d95b736d3b6f))

## [1.14.0](https://github.com/congminh1254/shopee-sdk/compare/v1.13.0...v1.14.0) (2026-08-05)


### Features

* **sdk:** implement principal manager and schemas for performance metrics ([9a21f81](https://github.com/congminh1254/shopee-sdk/commit/9a21f81f38dc44ced4662bc17ebdad9d0287cbef))


### Bug Fixes

* **livestream:** add ai_stream request parameter to start_session ([2248ff6](https://github.com/congminh1254/shopee-sdk/commit/2248ff68289ad364870e51aeeaf01b05d161e506))
* **payment:** change get_escrow_detail_batch HTTP method from POST to GET ([033b255](https://github.com/congminh1254/shopee-sdk/commit/033b255b5c16c8b946780c517b056525ee8f927c))

## [1.13.0](https://github.com/congminh1254/shopee-sdk/compare/v1.12.0...v1.13.0) (2026-06-28)


### Features

* **sdk:** synchronize SDK with latest schema changes ([493b40a](https://github.com/congminh1254/shopee-sdk/commit/493b40ad3ebf37ed5584a5cc5b663ec5ad3d38b6))

## [1.12.0](https://github.com/congminh1254/shopee-sdk/compare/v1.11.0...v1.12.0) (2026-06-18)


### Features

* add batch product management APIs and update schemas ([e3b26aa](https://github.com/congminh1254/shopee-sdk/commit/e3b26aaf857fcf0a658d02e5693a37d11fc2e7a1))


### Bug Fixes

* **sdk:** update bundle_deal and global_product endpoints to use HTTP GET ([d1ad54f](https://github.com/congminh1254/shopee-sdk/commit/d1ad54f93848d2d3b473fbead19a16a975c03c9b))
* **sdk:** update bundle_deal and global_product endpoints to use HTTP GET ([eddf77a](https://github.com/congminh1254/shopee-sdk/commit/eddf77a2971c77f0117a31106a95412e24306fd1))

## [1.11.0](https://github.com/congminh1254/shopee-sdk/compare/v1.10.0...v1.11.0) (2026-06-05)


### Features

* **schemas:** update returns and product schemas to align with API specs ([8b3c702](https://github.com/congminh1254/shopee-sdk/commit/8b3c70268918f5db7917bdc3bbdde644e1a5ba1f))
* **sdk:** implement get_discount and get_variations endpoints ([b9db0f9](https://github.com/congminh1254/shopee-sdk/commit/b9db0f952e1f253174dfb0462dcfe2531df94068))

## [1.10.0](https://github.com/congminh1254/shopee-sdk/compare/v1.9.0...v1.10.0) (2026-05-30)


### Features

* **schemas:** add return_code, collection_pin_code, and txn_title fields ([a8b80e8](https://github.com/congminh1254/shopee-sdk/commit/a8b80e830d4acabb7b10719bb63beec429db8d69))

## [1.9.0](https://github.com/congminh1254/shopee-sdk/compare/v1.8.0...v1.9.0) (2026-05-23)


### Features

* implement order cancellation estimate API and partial cancellation schema fields ([a05906d](https://github.com/congminh1254/shopee-sdk/commit/a05906d20bc04cf6aaec3eb2a190af10b0229ee7))

## [1.8.0](https://github.com/congminh1254/shopee-sdk/compare/v1.7.0...v1.8.0) (2026-05-22)


### Features

* update getAuthorizationUrl with separate baseAuthUrl ([c11837f](https://github.com/congminh1254/shopee-sdk/commit/c11837f3a02860919f1c586abacebb2ad3f65994))

## [1.7.0](https://github.com/congminh1254/shopee-sdk/compare/v1.6.2...v1.7.0) (2026-05-21)


### Features

* resolve API Schema Gaps, Implement Missing Media & Payment Endpoints, and Distribute 100% Test Coverage ([#187](https://github.com/congminh1254/shopee-sdk/issues/187)) ([20bf05e](https://github.com/congminh1254/shopee-sdk/commit/20bf05e74b485d904f11a6557b479f573c47dab4))

## [1.6.2](https://github.com/congminh1254/shopee-sdk/compare/v1.6.1...v1.6.2) (2026-05-20)


### Bug Fixes

* handle multipart upload bodies correctly in ShopeeFetch ([#185](https://github.com/congminh1254/shopee-sdk/issues/185)) ([c9b1805](https://github.com/congminh1254/shopee-sdk/commit/c9b1805c13ad8a02a164640e03196980da91fdda))

## [1.6.1](https://github.com/congminh1254/shopee-sdk/compare/v1.6.0...v1.6.1) (2026-05-16)


### Bug Fixes

* **logistics:** align logistics request schema types with spec-audit “Request field gaps” ([#174](https://github.com/congminh1254/shopee-sdk/issues/174)) ([5692d14](https://github.com/congminh1254/shopee-sdk/commit/5692d148ca62651399d495410ad0a12cbf2714a2))

## [1.6.0](https://github.com/congminh1254/shopee-sdk/compare/v1.5.7...v1.6.0) (2026-05-16)


### Features

* **logistics:** add new endpoints for logistics ([#153](https://github.com/congminh1254/shopee-sdk/issues/153)) ([0d208aa](https://github.com/congminh1254/shopee-sdk/commit/0d208aa6ed751a9291a5b6748240facbea22bcfb))

## [1.5.7](https://github.com/congminh1254/shopee-sdk/compare/v1.5.6...v1.5.7) (2026-05-16)


### Bug Fixes

* **logistics:** correct order_sn_list → order_list for 3 shipping document param types ([#171](https://github.com/congminh1254/shopee-sdk/issues/171)) ([30f10ac](https://github.com/congminh1254/shopee-sdk/commit/30f10ac9023875694ead621d313f58ff7377fb65))

## [1.5.6](https://github.com/congminh1254/shopee-sdk/compare/v1.5.5...v1.5.6) (2026-04-28)


### Bug Fixes

* migrate ESLint config to flat config format (ESLint v10) ([#158](https://github.com/congminh1254/shopee-sdk/issues/158)) ([86d4546](https://github.com/congminh1254/shopee-sdk/commit/86d454695079b3ff5e2812c35717acf93765cad9))

## [1.5.5](https://github.com/congminh1254/shopee-sdk/compare/v1.5.4...v1.5.5) (2026-03-31)


### Bug Fixes

* align audited endpoint HTTP methods with spec definitions ([#146](https://github.com/congminh1254/shopee-sdk/issues/146)) ([5dba848](https://github.com/congminh1254/shopee-sdk/commit/5dba8488d04362950ac6602c3c2272f4ce646019))
* Align Video product performance endpoint with Shopee spec path ([#148](https://github.com/congminh1254/shopee-sdk/issues/148)) ([669933b](https://github.com/congminh1254/shopee-sdk/commit/669933ba0b6b2cd956dd51d3452d3a8c2069567c))

## [1.5.4](https://github.com/congminh1254/shopee-sdk/compare/v1.5.3...v1.5.4) (2026-03-04)


### Bug Fixes

* correct GET/POST method and parameter schemas across multiple managers ([#127](https://github.com/congminh1254/shopee-sdk/issues/127)) ([4b06a5d](https://github.com/congminh1254/shopee-sdk/commit/4b06a5d985e5b84888a7a4122f4921d03564e56d))

## [1.5.3](https://github.com/congminh1254/shopee-sdk/compare/v1.5.2...v1.5.3) (2026-03-01)


### Bug Fixes

* handle binary PDF responses and correct DownloadShippingDocumentParams types ([#121](https://github.com/congminh1254/shopee-sdk/issues/121)) ([090d293](https://github.com/congminh1254/shopee-sdk/commit/090d293ffe37c4c601902586aeb375b50e0a3540))

## [1.5.2](https://github.com/congminh1254/shopee-sdk/compare/v1.5.1...v1.5.2) (2026-01-27)


### Bug Fixes

* Remove extra newline in release-please.yml ([#111](https://github.com/congminh1254/shopee-sdk/issues/111)) ([6c84c01](https://github.com/congminh1254/shopee-sdk/commit/6c84c015923114cd4ec48491ebf124106170dc6c))

## [1.5.1](https://github.com/congminh1254/shopee-sdk/compare/v1.5.0...v1.5.1) (2026-01-27)


### Bug Fixes

* Add npm publish step to release workflow ([#109](https://github.com/congminh1254/shopee-sdk/issues/109)) ([edde153](https://github.com/congminh1254/shopee-sdk/commit/edde153f67a5bc32cc686549ca9509d89e06ac0c))

## [1.5.0](https://github.com/congminh1254/shopee-sdk/compare/v1.4.0...v1.5.0) (2026-01-26)


### Features

* sync SDK with latest Shopee API schemas ([#101](https://github.com/congminh1254/shopee-sdk/issues/101)) ([97bb272](https://github.com/congminh1254/shopee-sdk/commit/97bb272d8e1e37b9a617eb29d23411d426582889))

## [1.4.0](https://github.com/congminh1254/shopee-sdk/compare/v1.3.0...v1.4.0) (2025-11-27)


### Features

* support AMS manager ([#92](https://github.com/congminh1254/shopee-sdk/issues/92)) ([8440666](https://github.com/congminh1254/shopee-sdk/commit/8440666231b1fae86cb5231d9eeafc429b976c61))

## [1.3.0](https://github.com/congminh1254/shopee-sdk/compare/v1.2.0...v1.3.0) (2025-11-11)


### Features

* add SIP discount endpoints to DiscountManager ([#74](https://github.com/congminh1254/shopee-sdk/issues/74)) ([de7ec86](https://github.com/congminh1254/shopee-sdk/commit/de7ec86c9daa3d0ca48c3685e625b6c1fd340d6b))

## [1.2.0](https://github.com/congminh1254/shopee-sdk/compare/v1.1.0...v1.2.0) (2025-10-23)


### Features

* **returns:** add getReverseTrackingInfo function for return logistics tracking ([#72](https://github.com/congminh1254/shopee-sdk/issues/72)) ([7a987b8](https://github.com/congminh1254/shopee-sdk/commit/7a987b809a3db452adf308c85125ca173b6c4c39))

## [1.1.0](https://github.com/congminh1254/shopee-sdk/compare/v1.0.0...v1.1.0) (2025-10-06)


### Features

* auto-generate version constant for tree-shaking compatibility ([#68](https://github.com/congminh1254/shopee-sdk/issues/68)) ([26c17d0](https://github.com/congminh1254/shopee-sdk/commit/26c17d0ab1b97d89bc5951165cbf7d60361f1630))

## [1.0.0](https://github.com/congminh1254/shopee-sdk/compare/v0.10.0...v1.0.0) (2025-10-04)


### Features

* **add-on-deal:** implement complete AddOnDeal manager with all 14 endpoints ([#43](https://github.com/congminh1254/shopee-sdk/issues/43)) ([5669cb9](https://github.com/congminh1254/shopee-sdk/commit/5669cb983783395f6fe95e09b2cd8f380fe865c6))
* **ads:** implement 14 missing endpoints with complete TypeScript types, tests, and documentation ([#51](https://github.com/congminh1254/shopee-sdk/issues/51)) ([07fa313](https://github.com/congminh1254/shopee-sdk/commit/07fa3133f6732fcb39e6ccdad1108a24610fc87c))
* **bundle-deal:** implement BundleDeal manager with all endpoints ([#42](https://github.com/congminh1254/shopee-sdk/issues/42)) ([60ac305](https://github.com/congminh1254/shopee-sdk/commit/60ac3054c22f53ce2417d44713b2f3c523e31a67))
* **discount:** implement DiscountManager with all 9 API endpoints ([#40](https://github.com/congminh1254/shopee-sdk/issues/40)) ([5db4ba9](https://github.com/congminh1254/shopee-sdk/commit/5db4ba9a29de0c4f5abaf8f828ad23fdd7753b26))
* **fbs:** implement FBS manager with all 4 Brazil-specific endpoints ([#56](https://github.com/congminh1254/shopee-sdk/issues/56)) ([c14f924](https://github.com/congminh1254/shopee-sdk/commit/c14f924c8fa26a99bd79fb81bc5ccd3bf4854cfe))
* **first-mile:** implement FirstMileManager with all 16 endpoints ([#36](https://github.com/congminh1254/shopee-sdk/issues/36)) ([8db6248](https://github.com/congminh1254/shopee-sdk/commit/8db6248e1ff9a61b1d939b6413b75ef65ee740da))
* **follow-prize:** implement FollowPrizeManager with all 6 endpoints ([#46](https://github.com/congminh1254/shopee-sdk/issues/46)) ([6eb6ec5](https://github.com/congminh1254/shopee-sdk/commit/6eb6ec5a851566cbe39ba1dd0d1c7b8b6f83abce))
* **global-product:** implement complete GlobalProduct manager with all 34 endpoints ([#30](https://github.com/congminh1254/shopee-sdk/issues/30)) ([6a31507](https://github.com/congminh1254/shopee-sdk/commit/6a31507d216755c6872fea8b35b2bf25622fa767))
* implement Media manager with image and video upload endpoints ([#23](https://github.com/congminh1254/shopee-sdk/issues/23)) ([83a52bd](https://github.com/congminh1254/shopee-sdk/commit/83a52bd28930ac76d7915bb836bb045d5e7f6ce5))
* **livestream:** implement complete LiveStream manager with all 25 endpoints ([#60](https://github.com/congminh1254/shopee-sdk/issues/60)) ([7e50486](https://github.com/congminh1254/shopee-sdk/commit/7e504865cf2994f6a4e40d8dade9708dcb8b6c33))
* **logistics:** implement all 41 logistics manager functions with comprehensive tests and documentation ([#34](https://github.com/congminh1254/shopee-sdk/issues/34)) ([4bf9120](https://github.com/congminh1254/shopee-sdk/commit/4bf9120328ae9e1e5974589857b55637f0952a6e))
* **media-space:** implement MediaSpace manager with all 6 endpoints ([#22](https://github.com/congminh1254/shopee-sdk/issues/22)) ([e8c42d0](https://github.com/congminh1254/shopee-sdk/commit/e8c42d02aa822e3c1ac75b5975d2f22a3de28f9a))
* **merchant:** implement merchant manager with all endpoints ([#25](https://github.com/congminh1254/shopee-sdk/issues/25)) ([ba629d0](https://github.com/congminh1254/shopee-sdk/commit/ba629d0b5abca925091ea52f0d0c5d804a7fb559))
* **order:** implement 14 missing Order Manager functions with comprehensive tests and documentation ([#32](https://github.com/congminh1254/shopee-sdk/issues/32)) ([8f633ee](https://github.com/congminh1254/shopee-sdk/commit/8f633ee08899854cf41160de2b1f4b7011344d0d))
* **payment:** implement all missing Payment Manager endpoints with comprehensive tests and documentation ([#38](https://github.com/congminh1254/shopee-sdk/issues/38)) ([34ea6df](https://github.com/congminh1254/shopee-sdk/commit/34ea6df8bef2c561cbd969ee3e1dd27afdf83d01))
* **returns:** implement ReturnsManager with all 14 APIs and comprehensive documentation ([#49](https://github.com/congminh1254/shopee-sdk/issues/49)) ([75218c8](https://github.com/congminh1254/shopee-sdk/commit/75218c87f1272ee3374b616058331f2942595efe))
* **sbs:** implement SBS manager with all 5 warehouse inventory endpoints ([#55](https://github.com/congminh1254/shopee-sdk/issues/55)) ([2c7d742](https://github.com/congminh1254/shopee-sdk/commit/2c7d74236cdabc644f829802fd8a10210d88e23e))
* **shop-category:** implement ShopCategoryManager with all 7 endpoints ([#48](https://github.com/congminh1254/shopee-sdk/issues/48)) ([d2a3aac](https://github.com/congminh1254/shopee-sdk/commit/d2a3aac8d883c4660b979f010c4597dcaa8818f6))
* **shop-flash-sale:** add ShopFlashSaleManager with all 11 endpoints ([#45](https://github.com/congminh1254/shopee-sdk/issues/45)) ([5c47e28](https://github.com/congminh1254/shopee-sdk/commit/5c47e2866a1a4aa1e88ec37f6d7150d36f983a96))
* **shop:** implement ShopManager with all 6 endpoints ([#24](https://github.com/congminh1254/shopee-sdk/issues/24)) ([dc1477f](https://github.com/congminh1254/shopee-sdk/commit/dc1477fce6fa27fa64423f1eb3e5269d194a523f))
* **top-picks:** implement TopPicks manager with all endpoints ([#47](https://github.com/congminh1254/shopee-sdk/issues/47)) ([f4b708b](https://github.com/congminh1254/shopee-sdk/commit/f4b708bd4a5bba2a669b1cdff6b3bfa8ccd5d46c))


### Bug Fixes

* **voucher:** correct test types, expand coverage, and fix documentation ([#44](https://github.com/congminh1254/shopee-sdk/issues/44)) ([7640adf](https://github.com/congminh1254/shopee-sdk/commit/7640adf0b1f5ed85ba4ec53758ce1592723cf1df))


### Documentation

* promote v1.0 major release with complete API coverage and add User-Agent header ([#67](https://github.com/congminh1254/shopee-sdk/issues/67)) ([2d15a54](https://github.com/congminh1254/shopee-sdk/commit/2d15a54048661e7a94b0065350d225f7cd00cb39))

## [0.10.0](https://github.com/congminh1254/shopee-sdk/compare/v0.9.0...v0.10.0) (2025-10-01)


### Features

* **product:** implement all 55 Product Manager endpoints with complete test coverage ([#16](https://github.com/congminh1254/shopee-sdk/issues/16)) ([8b67e2d](https://github.com/congminh1254/shopee-sdk/commit/8b67e2ddc5b1d738f1a2deec43b1e92903cdb6ef))

## [0.9.0](https://github.com/congminh1254/shopee-sdk/compare/v0.8.1...v0.9.0) (2025-06-23)


### Features

* Support proxy for API request ([623084d](https://github.com/congminh1254/shopee-sdk/commit/623084d8dafc92b5cff1a68d0be8a555c02e2d33))

## [0.8.1](https://github.com/congminh1254/shopee-sdk/compare/v0.8.0...v0.8.1) (2025-05-19)


### Bug Fixes

* fix missing field name ([65fb40b](https://github.com/congminh1254/shopee-sdk/commit/65fb40b1e1d8681498eeb0595d20b49aa314f3ed))

## [0.8.0](https://github.com/congminh1254/shopee-sdk/compare/v0.7.0...v0.8.0) (2025-05-19)


### Features

* support get product model ([12dd489](https://github.com/congminh1254/shopee-sdk/commit/12dd48934f632fa40cbc1a00cd140d77139b6ba0))

## [0.7.0](https://github.com/congminh1254/shopee-sdk/compare/v0.6.0...v0.7.0) (2025-05-12)


### Features

* implement account health manager ([738d4ce](https://github.com/congminh1254/shopee-sdk/commit/738d4ce0df947567f8cf54648e323ce4b26fcc3f))

## [0.6.0](https://github.com/congminh1254/shopee-sdk/compare/v0.5.0...v0.6.0) (2025-05-11)


### Features

* refresh token before expired ([2921719](https://github.com/congminh1254/shopee-sdk/commit/2921719d018c20b35d5409623242318880c81d6b))

## [0.5.0](https://github.com/congminh1254/shopee-sdk/compare/v0.4.0...v0.5.0) (2025-05-11)

### Features

- Finalizing Ads manager ([ea9ab86](https://github.com/congminh1254/shopee-sdk/commit/ea9ab86ca6f033dc97902ac367f23680e93aac98))

## [0.4.0](https://github.com/congminh1254/shopee-sdk/compare/v0.3.0...v0.4.0) (2025-05-11)

### Features

- Implement ads get recommended keyword list ([43c056e](https://github.com/congminh1254/shopee-sdk/commit/43c056e811fdc407cabae241c2d3aae9b66a165b))

## [0.3.0](https://github.com/congminh1254/shopee-sdk/compare/v0.2.0...v0.3.0) (2025-05-11)

### Features

- configure release-please for automated versioning ([88859e1](https://github.com/congminh1254/shopee-sdk/commit/88859e1623ffb4da0c73d4964d36d0be1e199f37))
- Implement basic fetch ([#1](https://github.com/congminh1254/shopee-sdk/issues/1)) ([400c118](https://github.com/congminh1254/shopee-sdk/commit/400c11801089d5aaa1b62701833fc87913c0c2d0))
- Implement get total balance ads ([4fb8946](https://github.com/congminh1254/shopee-sdk/commit/4fb8946bccda702e88f4bcaf141f4150dfe36fb7))
- Implement getShopToggleInfo in ads ([f2d6541](https://github.com/congminh1254/shopee-sdk/commit/f2d6541f3c42e640cc8e3f63959d74d16ea1532f))

## [0.2.0](https://github.com/congminh1254/shopee-sdk/compare/v0.1.6...v0.2.0) (2025-05-11)

### Features

- configure release-please for automated versioning ([88859e1](https://github.com/congminh1254/shopee-sdk/commit/88859e1623ffb4da0c73d4964d36d0be1e199f37))

## Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
