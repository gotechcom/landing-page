const faqs = [
  {
    question: "Phần mềm quản lý bán hàng GoStore.vn có những tính năng gì nổi bật?",
    answer:
      "GoStore.vn là phần mềm quản lý bán hàng đa kênh toàn diện, bao gồm hệ thống POS bán hàng tại quầy, website thương mại điện tử tích hợp sẵn, quản lý kho và tồn kho theo thời gian thực, báo cáo doanh thu chi tiết, cùng công cụ chatbot và email marketing. Nền tảng được thiết kế cho chuỗi cửa hàng, nhà hàng, siêu thị, thời trang, mỹ phẩm và nhiều ngành hàng khác tại Việt Nam.",
  },
  {
    question: "Giải pháp AI doanh nghiệp của GoTechCom được triển khai như thế nào?",
    answer:
      "Quy trình triển khai giải pháp AI doanh nghiệp tại GoTechCom bắt đầu bằng việc phân tích hiện trạng và nhu cầu cụ thể của doanh nghiệp. Sau đó, đội ngũ chuyên gia sẽ tư vấn chiến lược AI phù hợp, từ chatbot chăm sóc khách hàng, tự động hóa quy trình, đến phân tích dữ liệu thông minh. Chúng tôi hỗ trợ đào tạo nhân viên và đồng hành trong suốt quá trình vận hành để đảm bảo hiệu quả tối ưu.",
  },
  {
    question: "Dịch vụ phát triển phần mềm theo yêu cầu có quy trình ra sao?",
    answer:
      "Dịch vụ phát triển phần mềm theo yêu cầu của GoTechCom tuân theo quy trình Agile/Scrum chuyên nghiệp. Bước đầu tiên là khảo sát và phân tích nghiệp vụ, tiếp theo là thiết kế kiến trúc hệ thống và giao diện người dùng. Quá trình phát triển được chia thành các sprint ngắn, cho phép khách hàng theo dõi tiến độ và phản hồi liên tục. Cuối cùng, sản phẩm được kiểm thử nghiêm ngặt trước khi bàn giao và bảo hành.",
  },
  {
    question: "Chi phí cho các dịch vụ công nghệ tại Việt Nam của GoTechCom như thế nào?",
    answer:
      "GoTechCom cung cấp nhiều gói dịch vụ linh hoạt phù hợp với doanh nghiệp vừa và nhỏ tại Việt Nam. Phần mềm quản lý bán hàng GoStore.vn có các gói từ cơ bản đến nâng cao với mức giá cạnh tranh. Dịch vụ phát triển phần mềm theo yêu cầu và tư vấn giải pháp AI doanh nghiệp được báo giá dựa trên phạm vi dự án cụ thể. Hãy liên hệ để nhận tư vấn miễn phí và báo giá chi tiết.",
  },
  {
    question: "GoTechCom hỗ trợ khách hàng ở những khu vực nào?",
    answer:
      "GoTechCom có trụ sở chính tại Hà Nội và cung cấp các dịch vụ công nghệ tại Việt Nam trên toàn quốc. Đội ngũ hỗ trợ kỹ thuật hoạt động 24/7, sẵn sàng giải đáp thắc mắc và xử lý sự cố cho khách hàng sử dụng phần mềm quản lý bán hàng GoStore.vn cũng như các dịch vụ khác. Chúng tôi cũng hỗ trợ triển khai trực tiếp tại các tỉnh thành lớn như TP.HCM, Đà Nẵng, Hải Phòng và Cần Thơ.",
  },
  {
    question: "BetinyAI có an toàn cho trẻ em không?",
    answer:
      "BetinyAI được thiết kế với tiêu chí an toàn tuyệt đối cho trẻ em. Sản phẩm không có màn hình, giúp bảo vệ thị lực và giảm thời gian tiếp xúc thiết bị điện tử. BetinyAI tuân thủ nghiêm ngặt tiêu chuẩn COPPA (Mỹ) và GDPR (châu Âu) về bảo vệ dữ liệu trẻ em. Nội dung AI được kiểm duyệt kỹ lưỡng, đảm bảo phù hợp với lứa tuổi tiểu học. Phụ huynh có thể theo dõi hoạt động và vị trí của con qua ứng dụng đi kèm.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-section-alt py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Câu hỏi thường gặp
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Giải đáp thắc mắc về
            <br />
            <span className="text-primary">phần mềm quản lý bán hàng</span>
            {" "}&amp; dịch vụ
          </h2>
          <p className="mt-4 text-lg text-muted">
            Tổng hợp những câu hỏi phổ biến nhất về phần mềm quản lý bán hàng
            GoStore.vn, giải pháp AI doanh nghiệp và các dịch vụ công nghệ tại
            Việt Nam của GoTechCom. Nếu bạn cần thêm thông tin, hãy{" "}
            <a
              href="#contact"
              className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark"
            >
              liên hệ với chúng tôi
            </a>
            .
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-white p-6 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 md:p-8"
            >
              <h3 className="text-lg font-bold text-foreground md:text-xl">
                {faq.question}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-base text-muted">
            Không tìm thấy câu trả lời? Xem thêm{" "}
            <a
              href="#products"
              className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark"
            >
              sản phẩm chi tiết
            </a>{" "}
            hoặc{" "}
            <a
              href="#services"
              className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark"
            >
              dịch vụ của chúng tôi
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
