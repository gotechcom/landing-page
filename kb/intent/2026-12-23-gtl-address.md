---
issue: 16
description: "Đổi địa chỉ công ty trên gotechcom.com sang địa chỉ mới ở Phường Láng"
type: task
focus: P1
spec: kb/specs/2026-12-23-gtl-address.md
---

# Cập nhật địa chỉ công ty trên landing page

*Ghi lại bằng lời người đặt — 2026-12-23.*

"Địa chỉ: Tầng 4, Số 185 Chùa Láng, Phường Láng, Thành phố Hà Nội, Việt Nam. Update lại giúp tôi thông tin này ở landing page của
công ty được ko?"

Type: task · Focus: P1

## What

Mọi chỗ hiển thị hoặc mang địa chỉ cũ (tiếng Việt, tiếng Anh, JSON-LD) được đổi sang địa chỉ mới; JSON-LD không còn quận.
Không đổi nội dung nào khác.

## Why

Chủ công ty đã xác nhận địa chỉ mới.

## Check

`git grep -i -E 'Trường Chinh|Truong Chinh|Phương Mai|Phuong Mai|Đống Đa|Dong Da' -- src public` không ra gì và `pnpm build` thành công.
