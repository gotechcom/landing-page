export default function FAQ() {
  const faqs = [
    {
      question: "GoTechCom cung cấp những giải pháp gì?",
      answer:
        "GoTechCom cung cấp phần mềm quản lý bán hàng GoStore.vn, trợ lý AI BetinyAI, dịch vụ tư vấn AI, phát triển hạ tầng công nghệ và phát triển phần mềm theo yêu cầu.",
    },
    {
      question: "GoStore.vn phù hợp với loại hình doanh nghiệp nào?",
      answer:
        "GoStore.vn phù hợp với chuỗi cửa hàng, nhà hàng, siêu thị, thời trang, mỹ phẩm, điện máy, nhà thuốc và nhiều loại hình bán lẻ khác.",
    },
    {
      question: "BetinyAI có an toàn cho trẻ em không?",
      answer:
        "BetinyAI được thiết kế đặc biệt an toàn cho trẻ em: không màn hình, tuân thủ COPPA và GDPR, có kiểm soát nội dung và bảo mật tuyệt đối.",
    },
    {
      question: "GoTechCom có hỗ trợ doanh nghiệp ở tỉnh không?",
      answer:
        "Có, GoTechCom cung cấp dịch vụ trên toàn quốc. Với nền tảng điện toán đám mây, doanh nghiệp ở bất kỳ đâu đều có thể sử dụng các giải pháp của chúng tôi.",
    },
    {
      question: "Làm thế nào để bắt đầu sử dụng dịch vụ?",
      answer:
        "Quý khách có thể liên hệ qua số điện thoại +84 936 900 898 hoặc email thanhle@gotechcom.com để được tư vấn miễn phí và demo sản phẩm.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Câu hỏi thường gặp
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Giải đáp <span className="text-primary">thắc mắc</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Những câu hỏi phổ biến về sản phẩm và dịch vụ của GoTechCom.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border bg-white p-6 transition-all open:shadow-lg open:shadow-primary/5"
            >
              <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-foreground">
                {faq.question}
                <svg
                  className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
