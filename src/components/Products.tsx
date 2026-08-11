export default function Products() {
  return (
    <section id="products" className="bg-section-alt py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Sản phẩm
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Sản phẩm phần mềm quản lý bán hàng
            <br />
            <span className="text-primary">&amp; giải pháp AI doanh nghiệp</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Các nền tảng và sản phẩm được thiết kế để giải quyết bài toán thực
            tế của doanh nghiệp và người dùng Việt Nam. GoTechCom tự hào mang
            đến hệ sinh thái sản phẩm công nghệ đa dạng, từ phần mềm quản lý
            bán hàng đa kênh cho đến trợ lý AI giáo dục đột phá. Mỗi sản phẩm
            đều được phát triển dựa trên nghiên cứu kỹ lưỡng về nhu cầu thị
            trường Việt Nam, kết hợp các dịch vụ công nghệ tại Việt Nam tốt
            nhất để tạo nên giá trị thực cho người dùng.
          </p>
          <p className="mt-4 text-lg text-muted">
            Bên cạnh hai sản phẩm chủ lực dưới đây, chúng tôi còn cung cấp
            dịch vụ <a href="#services" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">phát triển phần mềm theo yêu cầu</a>,
            giúp doanh nghiệp xây dựng hệ thống công nghệ riêng biệt. Nếu bạn
            đang tìm kiếm giải pháp AI doanh nghiệp hoặc nền tảng quản lý kinh
            doanh toàn diện, hãy <a href="#contact" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">liên hệ với chúng tôi</a> để được tư vấn chi tiết.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* GoStore.vn */}
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-white p-8 transition-all hover:shadow-xl hover:shadow-primary/5 md:p-10">
            <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-primary/5 transition-transform group-hover:translate-x-4 group-hover:-translate-y-4" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    GoStore.vn
                  </h3>
                  <span className="text-sm font-medium text-primary">
                    Nền tảng quản lý bán hàng
                  </span>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-muted">
                Không chỉ là phần mềm quản lý bán hàng — GoStore cung cấp một
                giải pháp kinh doanh toàn diện kết hợp POS, website thương mại
                điện tử và công cụ hỗ trợ khách hàng trên nền tảng điện toán
                đám mây. Được ra mắt từ năm 2017, GoStore.vn đã trở thành nền
                tảng được hàng nghìn chủ shop, chuỗi cửa hàng và doanh nghiệp
                bán lẻ tại Việt Nam tin dùng. Hệ thống POS thông minh giúp
                nhân viên thao tác nhanh chóng, quản lý tồn kho chính xác theo
                thời gian thực, và tự động đồng bộ dữ liệu giữa các chi nhánh.
                Website thương mại điện tử tích hợp sẵn giúp doanh nghiệp mở
                rộng kênh bán hàng online mà không cần đầu tư hạ tầng riêng.
                GoStore cũng tích hợp các công cụ chatbot AI, email marketing
                và báo cáo phân tích doanh thu — tất cả trong một nền tảng
                duy nhất. Đây chính là giải pháp AI doanh nghiệp được thiết
                kế đặc biệt cho ngành bán lẻ Việt Nam. Xem thêm <a href="#services" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">dịch vụ tư vấn giải pháp AI</a> để tối ưu hiệu quả kinh doanh.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  "Hệ thống POS bán hàng",
                  "Website thương mại điện tử",
                  "Quản lý đa chi nhánh",
                  "Chat & Email Marketing",
                  "Quản lý kho & sản phẩm",
                  "Báo cáo kinh doanh",
                ].map((feature) => (
                  <div
                    key={feature}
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
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-6 text-sm text-muted">
                <strong>Khách hàng:</strong> Chuỗi cửa hàng, nhà hàng, siêu
                thị, thời trang, mỹ phẩm, điện máy, nhà thuốc...
              </div>

              <a
                href="https://gostore.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                Tìm hiểu thêm
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* BetinyAI */}
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-white p-8 transition-all hover:shadow-xl hover:shadow-accent/5 md:p-10">
            <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-accent/5 transition-transform group-hover:translate-x-4 group-hover:-translate-y-4" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-cyan-600 text-white">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    BetinyAI
                  </h3>
                  <span className="text-sm font-medium text-accent">
                    Trợ lý AI cho trẻ em
                  </span>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-muted">
                BetinyAI — &quot;Look Up, Child&quot; — trợ lý AI không màn hình
                dành cho trẻ em, kết hợp tương tác giọng nói tự nhiên, giáo dục
                cá nhân hóa và bảo mật tuyệt đối trong hình dáng đồ chơi nhồi
                bông dễ thương. Sản phẩm đại diện cho cam kết của GoTechCom
                trong việc ứng dụng giải pháp AI doanh nghiệp vào lĩnh vực giáo
                dục — một trong những dịch vụ công nghệ tại Việt Nam đang phát
                triển mạnh mẽ. BetinyAI sử dụng mô hình ngôn ngữ lớn được tinh
                chỉnh riêng cho trẻ em, đảm bảo nội dung an toàn, phù hợp lứa
                tuổi và kích thích sự tò mò, sáng tạo. Với lõi AI 4G tích hợp
                GPS, phụ huynh có thể yên tâm theo dõi vị trí con em mà không
                lo con tiếp xúc với màn hình độc hại. Sản phẩm tuân thủ nghiêm
                ngặt các tiêu chuẩn COPPA và GDPR về bảo vệ dữ liệu trẻ em.
                BetinyAI cũng là minh chứng cho năng lực phát triển phần mềm
                theo yêu cầu của đội ngũ GoTechCom — kết hợp phần cứng, AI và
                giáo dục trong một sản phẩm duy nhất. Khám phá thêm <a href="#about" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">về GoTechCom</a> và hành trình đổi mới sáng tạo.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  "AI giọng nói thông minh",
                  "Không màn hình, an toàn",
                  "Lõi AI 4G tích hợp GPS",
                  "NFC đổi tính cách",
                  "Học tiếng Anh & toán",
                  "Tuân thủ COPPA & GDPR",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-accent"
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
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-6 text-sm text-muted">
                <strong>Dành cho:</strong> Trẻ em tiểu học, phụ huynh quan tâm
                giáo dục an toàn và quyền riêng tư.
              </div>

              <a
                href="https://betinyai.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-cyan-700"
              >
                Tìm hiểu thêm
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
