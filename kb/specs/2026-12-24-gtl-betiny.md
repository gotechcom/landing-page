---
description: "Chữ về BetinyAI (vi, en, metadata) đổi từ thiết bị trẻ em sang thiết bị AI ghi âm và viết ghi chú"
---

# Chữ về BetinyAI nói đúng sản phẩm hiện nay

Intent: kb/intent/2026-12-24-gtl-betiny.md

## Mục tiêu

Người xem gotechcom.com, bằng tiếng Việt hay tiếng Anh, đọc thấy BetinyAI là thiết bị AI ghi âm và viết ghi chú.

## Ràng buộc

- Khối sản phẩm dùng đúng từng chữ trong intent. Năm ra mắt là 2026, năm tính năng.
- Link `https://betinyai.com` giữ nguyên.
- Không sửa GoStore, chữ của công ty, hay câu chữ khác.

## Tiêu chí chấp nhận

- Khi mở trang bằng tiếng Việt hoặc tiếng Anh thì khối sản phẩm có cùng nội dung, đủ mô tả và năm tính năng.
- Khi đọc hero, giới thiệu, FAQ và metadata thì tên sản phẩm là "BetinyAI", không phải "Betinyai.com" hay "Betinyai".
- Khi đọc giới thiệu và FAQ thì BetinyAI là "thiết bị AI ghi âm và viết ghi chú" / "an AI device that records and writes notes".
- Khi tìm trong `src` và `public` thì không còn chữ về trẻ em, không màn hình, GPS, phụ huynh hay ra mắt năm 2025.
- Khi đổi ngôn ngữ ở khổ 390 và 1280 px thì mọi chữ về BetinyAI đổi theo và bố cục không vỡ.

## Rủi ro cần test phủ

Tác nhân: chỉ người sửa repo ghi được các chữ này; trang không nhận dữ liệu nào mới. Layer: normal, chỉ đổi chữ tĩnh.

- Một ngôn ngữ còn sót câu cũ, hoặc hai ngôn ngữ lệch nội dung.
- Thẻ BetinyAI (năm tính năng) lệch với thẻ GoStore (sáu tính năng).
- Merge vào `main` là deploy thẳng lên production.

## Cần làm rõ

- JSON-LD `Product` của BetinyAI đang ghi "Giải pháp AI thông minh cho doanh nghiệp". Câu này không gọi là thiết bị trẻ em nên intent
  không nêu, nhưng cũng sai về sản phẩm. Đề xuất: đổi thành "Thiết bị AI ghi âm và viết ghi chú", vì đó là chữ về BetinyAI mà máy tìm kiếm đọc.
