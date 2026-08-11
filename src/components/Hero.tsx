export default function Hero() {
  return (
    <section id="main-content" aria-label="Giới thiệu" className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/50 to-cyan-50/30 pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Công nghệ tạo nên giá trị
          </div>

          <h1 className="animate-fade-in-up animation-delay-200 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Giải pháp công nghệ
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              toàn diện cho doanh nghiệp
            </span>
          </h1>

          <p className="animate-fade-in-up animation-delay-400 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            Từ năm 2015, GoTechCom đồng hành cùng hàng nghìn doanh nghiệp Việt
            Nam trong hành trình chuyển đổi số, ứng dụng AI và phát triển phần
            mềm.
          </p>

          <div className="animate-fade-in-up animation-delay-600 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
            >
              Khám phá sản phẩm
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
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-base font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
            >
              Liên hệ tư vấn
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-in-up animation-delay-600 mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: "10+", label: "Năm kinh nghiệm" },
              { value: "1000+", label: "Khách hàng" },
              { value: "5+", label: "Sản phẩm & dịch vụ" },
              { value: "24/7", label: "Hỗ trợ kỹ thuật" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
