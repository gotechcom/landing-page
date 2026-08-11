export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Left content */}
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              Về GoTechCom
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-foreground md:text-4xl">
              Đối tác cung cấp giải pháp AI doanh nghiệp
              <br />
              <span className="text-primary">&amp; phần mềm quản lý bán hàng</span> hàng đầu
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Công ty Cổ phần Công nghệ GoTechCom (GOTC CO.,LTD) được thành lập
              từ ngày <strong>18/11/2015</strong>, chuyên cung cấp các giải pháp
              phần mềm, nền tảng công nghệ và dịch vụ tư vấn AI cho doanh
              nghiệp vừa và nhỏ tại Việt Nam. Sứ mệnh của chúng tôi là mang đến
              những dịch vụ công nghệ tại Việt Nam có chất lượng quốc tế nhưng
              được tối ưu cho thị trường nội địa, giúp doanh nghiệp tiết kiệm
              chi phí và tăng trưởng bền vững trong kỷ nguyên số.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Với hơn 10 năm kinh nghiệm, chúng tôi tự hào đã đồng hành cùng
              hàng nghìn doanh nghiệp trong hành trình chuyển đổi số, từ quản
              lý bán hàng, thương mại điện tử đến ứng dụng trí tuệ nhân tạo.
              Đội ngũ kỹ sư của GoTechCom không ngừng nghiên cứu và phát triển
              các sản phẩm phần mềm quản lý bán hàng thế hệ mới, tích hợp công
              nghệ AI tiên tiến nhất. Chúng tôi cũng cung cấp dịch vụ phát triển
              phần mềm theo yêu cầu, giúp mỗi doanh nghiệp sở hữu hệ thống công
              nghệ mang dấu ấn riêng, phù hợp với quy trình vận hành đặc thù.
              Tìm hiểu thêm về <a href="#products" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">sản phẩm GoStore.vn</a> và <a href="#services" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">các dịch vụ công nghệ</a> mà chúng tôi cung cấp.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                {
                  icon: (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  text: "MST: 0107123893",
                },
                {
                  icon: (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  text: "Trụ sở tại Hà Nội",
                },
                {
                  icon: (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  ),
                  text: "Công ty Cổ phần",
                },
                {
                  icon: (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ),
                  text: "Đại diện: Lê Cao Minh Thành",
                },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 p-8 md:p-12">
              <div className="space-y-6">
                {[
                  {
                    year: "2015",
                    title: "Thành lập công ty",
                    desc: "GoTechCom ra đời với sứ mệnh số hóa doanh nghiệp Việt",
                  },
                  {
                    year: "2017",
                    title: "Ra mắt GoStore.vn",
                    desc: "Nền tảng quản lý bán hàng đa kênh toàn diện",
                  },
                  {
                    year: "2023",
                    title: "Dịch vụ tư vấn AI",
                    desc: "Mở rộng lĩnh vực tư vấn ứng dụng AI cho doanh nghiệp",
                  },
                  {
                    year: "2024",
                    title: "Ra mắt BetinyAI",
                    desc: "Trợ lý AI giáo dục không màn hình cho trẻ em",
                  },
                ].map((milestone, i) => (
                  <div
                    key={milestone.year}
                    className="flex gap-4"
                  >
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                        {milestone.year.slice(2)}
                      </div>
                      {i < 3 && (
                        <div className="mt-2 h-full w-px bg-primary/20" />
                      )}
                    </div>
                    <div className="pb-6">
                      <div className="text-xs font-semibold text-primary">
                        {milestone.year}
                      </div>
                      <div className="mt-1 text-base font-semibold text-foreground">
                        {milestone.title}
                      </div>
                      <div className="mt-1 text-sm text-muted">
                        {milestone.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
