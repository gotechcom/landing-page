const testimonials = [
  {
    name: "Nguyễn Thị Hương",
    title: "Giám đốc vận hành",
    company: "Chuỗi thời trang Bella Mode",
    content:
      "Từ khi triển khai phần mềm quản lý bán hàng GoStore.vn, doanh thu chuỗi 12 cửa hàng của chúng tôi tăng 35% chỉ trong 6 tháng đầu. Hệ thống POS hoạt động ổn định, quản lý tồn kho chính xác và báo cáo realtime giúp tôi ra quyết định kinh doanh nhanh hơn. Đội ngũ GoTechCom hỗ trợ rất nhiệt tình, đặc biệt trong giai đoạn chuyển đổi từ phần mềm cũ sang GoStore. Đây thực sự là giải pháp AI doanh nghiệp mà chúng tôi đã tìm kiếm.",
  },
  {
    name: "Trần Văn Đức",
    title: "CEO & Founder",
    company: "Công ty TNHH EduSmart Việt Nam",
    content:
      "GoTechCom đã tư vấn và triển khai giải pháp AI doanh nghiệp cho EduSmart một cách bài bản và chuyên nghiệp. Chatbot AI chăm sóc khách hàng giúp giảm 60% lượng ticket hỗ trợ, trong khi hệ thống phân tích dữ liệu thông minh cho phép chúng tôi hiểu rõ hành vi học viên hơn. Quy trình phát triển phần mềm theo yêu cầu rất minh bạch, đúng tiến độ và chi phí hợp lý. Tôi đánh giá cao đội ngũ kỹ sư có chuyên môn sâu và luôn sẵn sàng hỗ trợ.",
  },
  {
    name: "Lê Minh Phương",
    title: "Quản lý chuỗi nhà hàng",
    company: "Nhà hàng Phở Việt 24h",
    content:
      "Chúng tôi đã thử nhiều phần mềm quản lý bán hàng nhưng GoStore.vn là giải pháp phù hợp nhất cho mô hình nhà hàng. Tính năng quản lý đa chi nhánh hoạt động mượt mà, đồng bộ thực đơn và giá cả giữa 8 cơ sở một cách tự động. Đặc biệt, dịch vụ phát triển phần mềm theo yêu cầu của GoTechCom đã giúp tích hợp GoStore với hệ thống đặt bàn và giao hàng online của chúng tôi. Các dịch vụ công nghệ tại Việt Nam của GoTechCom thực sự khác biệt về chất lượng.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Đánh giá khách hàng
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Khách hàng nói gì về
            <br />
            <span className="text-primary">giải pháp AI doanh nghiệp</span>
            {" "}chúng tôi
          </h2>
          <p className="mt-4 text-lg text-muted">
            Hơn 1.000 doanh nghiệp Việt Nam đã tin tưởng sử dụng phần mềm quản
            lý bán hàng và các dịch vụ công nghệ tại Việt Nam của GoTechCom.
            Dưới đây là những chia sẻ chân thực từ khách hàng đã đồng hành
            cùng chúng tôi. Xem thêm{" "}
            <a
              href="#products"
              className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark"
            >
              sản phẩm
            </a>{" "}
            và{" "}
            <a
              href="#services"
              className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark"
            >
              dịch vụ
            </a>{" "}
            để bắt đầu hành trình chuyển đổi số.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex flex-col rounded-2xl border border-border bg-white p-8 transition-all hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="h-5 w-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <div className="text-base font-bold text-foreground">
                  {testimonial.name}
                </div>
                <div className="mt-0.5 text-sm text-muted">
                  {testimonial.title}
                </div>
                <div className="mt-0.5 text-sm font-medium text-primary">
                  {testimonial.company}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
          >
            Bắt đầu trải nghiệm ngay
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
