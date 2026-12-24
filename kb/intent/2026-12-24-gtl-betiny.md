---
issue: 21
description: "Chữ về BetinyAI trên gotechcom.com nói đúng sản phẩm hiện nay: máy ghi âm viết ghi chú, đủ tiếng Việt và tiếng Anh"
type: task
focus: P1
spec: kb/specs/2026-12-24-gtl-betiny.md
---

# Chữ về BetinyAI trên gotechcom.com nói đúng sản phẩm hiện nay

*Ghi lại bằng lời người đặt — 2026-12-24. Repo công khai: chỗ tả sản phẩm cũ được thay bằng "[old product description]".*

> gtl-betiny: the BetinyAI text on gotechcom.com says what the product is today
>
> Repo: gotechcom/landing-page (public). Owner, 2026-12-24, after I proposed the words below: "sửa lại các chữ như đề xuất đi. Làm song ngữ cho đàng hoàng".
> Why: the company's site still describes an [old product description], while betinyai.com sells a voice recorder that writes notes.
>
> What must be true
> 1. src/i18n/vi.ts and src/i18n/en.ts describe the same product with the same content, both complete. Product block, Vietnamese, exact words:
>    - name: BetinyAI; year: 2026
>    - description: BetinyAI ghi lại buổi học, buổi họp và viết thành ghi chú cho bạn. Bạn đặt Betiny lên bàn và bấm hai lần để ghi âm. Khi bạn ghi xong, BetinyAI tự chép lời, đặt tiêu đề và viết vài dòng tóm tắt.
>    - features: Bấm hai lần để bắt đầu ghi âm / Tự chép lời, đặt tiêu đề và tóm tắt / Xem ghi chú trên điện thoại hoặc máy tính / Tìm lại buổi cũ bằng một từ khoá / Chia sẻ ghi chú bằng một đường dẫn
>    Five features replace six: check the layout holds with five.
>    English, same content (my wording, correct the English if needed):
>    - description: BetinyAI records your lectures and meetings and turns them into notes. Put Betiny on the table and press twice to record. When you finish, BetinyAI transcribes the recording, gives it a title and writes a short summary.
>    - features: Press twice to start recording / Automatic transcript, title and summary / Read your notes on your phone or computer / Find an old session with one keyword / Share a note with a link
> 2. "Betinyai.com" as a product name becomes "BetinyAI" everywhere in both languages (hero, about, FAQ, metadata, JSON-LD, alt texts); links to https://betinyai.com stay.
> 3. FAQ and any other sentence that carries the [old product description]: "thiết bị AI ghi âm và viết ghi chú" / "an AI device that records and writes notes".
> 4. Nothing in the shipped code still says [old product description] or a 2025 launch about BetinyAI, in either language (grep, with one known hit on main first to prove the grep works). A product picture that shows the [old product]: name it in your report, do not replace it.
> 5. The language switch shows the whole BetinyAI text in the chosen language: check both in a browser, 390 and 1280 px, pictures in the PR.
> Out: GoStore, the company's own texts, other wording. If something else is wrong, name it in the report.
> One small PR, no story needed; follow the repo's own kb habit lightly. A merge to main deploys the site by itself. I merge; you never merge. session-done with PR and head when the checks are green.

Bổ sung của điều phối viên, 2026-12-24:

> Your AC on this is strict: on the shipped site, in both languages, metadata, JSON-LD, alt texts and picture file names included, nothing links BetinyAI to the [old product description]. In the PR title and body just say "old product description", do not describe the old device (public repo).

Type: task · Focus: P1

## What

Khối sản phẩm, hero, giới thiệu, FAQ và metadata nói về BetinyAI như máy ghi âm viết ghi chú, cùng nội dung ở cả hai ngôn ngữ.

## Why

Trang công ty còn mang mô tả sản phẩm cũ, trong khi betinyai.com bán máy ghi âm viết ghi chú.

## Check

Tìm các từ của mô tả sản phẩm cũ và "Betinyai.com" trong `src` và `public`: trên `main` có kết quả, trên nhánh chỉ còn các link
`https://betinyai.com`. `pnpm build` thành công.
