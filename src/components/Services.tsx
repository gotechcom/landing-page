const services = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Tư vấn giải pháp AI doanh nghiệp",
    description:
      "Tư vấn và hỗ trợ doanh nghiệp ứng dụng trí tuệ nhân tạo vào quy trình vận hành, marketing, chăm sóc khách hàng và tự động hóa nghiệp vụ. Dịch vụ giải pháp AI doanh nghiệp của GoTechCom bao gồm phân tích dữ liệu thông minh, xây dựng chatbot và trợ lý AI tùy chỉnh theo nhu cầu riêng, tự động hóa các quy trình lặp đi lặp lại, và đào tạo đội ngũ nhân viên làm chủ công nghệ AI. Chúng tôi đã triển khai thành công cho nhiều doanh nghiệp bán lẻ, giáo dục và dịch vụ tại Việt Nam.",
    highlights: [
      "Phân tích dữ liệu thông minh",
      "Chatbot & trợ lý AI tùy chỉnh",
      "Tự động hóa quy trình",
      "Đào tạo đội ngũ ứng dụng AI",
    ],
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    title: "Phát triển hạ tầng công nghệ",
    description:
      "Thiết kế, xây dựng và tối ưu hạ tầng công nghệ cho doanh nghiệp và đối tác, từ hệ thống cloud, server đến kiến trúc microservices. Hạ tầng công nghệ vững chắc là nền tảng để triển khai hiệu quả phần mềm quản lý bán hàng và các giải pháp AI doanh nghiệp. Đội ngũ GoTechCom có chuyên môn sâu về cloud infrastructure trên AWS, Azure và GCP, triển khai DevOps và CI/CD pipeline tự động, thiết kế kiến trúc hệ thống microservices linh hoạt, cùng hệ thống bảo mật và giám sát 24/7. Đây là một trong những dịch vụ công nghệ tại Việt Nam được nhiều doanh nghiệp đánh giá cao.",
    highlights: [
      "Cloud infrastructure",
      "DevOps & CI/CD",
      "Kiến trúc hệ thống",
      "Bảo mật & giám sát",
    ],
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Phát triển phần mềm theo yêu cầu",
    description:
      "Thiết kế và phát triển phần mềm, ứng dụng web, mobile app theo yêu cầu riêng biệt của từng doanh nghiệp và dự án. Dịch vụ phát triển phần mềm theo yêu cầu của GoTechCom bao gồm xây dựng web application, phát triển mobile app cho iOS và Android, thiết kế API và hệ thống backend mạnh mẽ, cùng tích hợp với các dịch vụ bên thứ ba như cổng thanh toán, dịch vụ giao hàng, và nền tảng marketing. Chúng tôi áp dụng quy trình Agile/Scrum, đảm bảo tiến độ minh bạch và sản phẩm cuối cùng đáp ứng đúng yêu cầu kinh doanh.",
    highlights: [
      "Web application",
      "Mobile app (iOS & Android)",
      "API & hệ thống backend",
      "Tích hợp bên thứ ba",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Dịch vụ
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Dịch vụ phát triển phần mềm theo yêu cầu
            <br />
            <span className="text-primary">&amp; giải pháp AI doanh nghiệp</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Đội ngũ chuyên gia của GoTechCom sẵn sàng đồng hành cùng bạn trong
            mọi dự án công nghệ. Với hơn 10 năm kinh nghiệm trong lĩnh vực các
            dịch vụ công nghệ tại Việt Nam, chúng tôi cung cấp ba nhóm dịch vụ
            chính: tư vấn giải pháp AI doanh nghiệp, phát triển hạ tầng công
            nghệ và phát triển phần mềm theo yêu cầu. Mỗi dịch vụ đều được
            thiết kế linh hoạt, phù hợp với quy mô và ngân sách của doanh
            nghiệp — từ startup đến tập đoàn. Chúng tôi không chỉ xây dựng
            phần mềm mà còn tư vấn chiến lược công nghệ dài hạn, giúp doanh
            nghiệp tối ưu chi phí vận hành và tăng năng suất lao động. Tìm hiểu
            thêm về <a href="#products" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">sản phẩm GoStore.vn</a> và <a href="#contact" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">liên hệ tư vấn miễn phí</a>.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-white p-8 transition-all hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                {service.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {service.description}
              </p>
              <ul className="mt-5 space-y-2">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                Tư vấn ngay
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
