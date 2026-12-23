---
description: "Đổi địa chỉ công ty (vi, en, JSON-LD) sang Tầng 4, Số 185 Chùa Láng, Phường Láng"
---

# Cập nhật địa chỉ công ty

Intent: kb/intent/2026-12-23-gtl-address.md

## Mục tiêu

Trang web và dữ liệu có cấu trúc chỉ còn địa chỉ mới.

## Thay đổi

- `src/i18n/vi.ts` (2 chỗ): "Tầng 4, Số 185 Chùa Láng, Phường Láng, Thành phố Hà Nội, Việt Nam".
- `src/i18n/en.ts` (2 chỗ): "4th Floor, 185 Chua Lang, Lang Ward, Hanoi, Vietnam".
- JSON-LD trong `src/app/layout.tsx`: `streetAddress` "Tầng 4, Số 185 Chùa Láng"; `addressLocality` "Phường Láng";
  `addressRegion` "Thành phố Hà Nội"; `addressCountry` "VN" giữ nguyên.

## Ràng buộc

Không sửa nội dung nào khác (mô tả sản phẩm, tên rút gọn công ty, ...).

## Tiêu chí

- grep tên đường, phường, quận cũ trong `src` và `public` không ra gì.
- `pnpm build` thành công.

## Rủi ro

Merge vào `main` là deploy thẳng lên production (`.github/workflows/deploy.yml`).
