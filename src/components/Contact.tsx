export default function Contact() {
  return (
    <section id="contact" className="bg-section-alt py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Liên hệ
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Bắt đầu dự án{" "}
            <span className="text-primary">cùng chúng tôi</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Hãy liên hệ để nhận tư vấn miễn phí về giải pháp công nghệ phù hợp
            cho doanh nghiệp của bạn.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {/* Phone */}
          <a
            href="tel:+84936900898"
            className="group flex flex-col items-center rounded-2xl border border-border bg-white p-8 text-center transition-all hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <svg className="h-7 w-7" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-bold text-foreground">
              Điện thoại
            </h3>
            <p className="mt-2 text-base font-medium text-primary">
              +84 936 900 898
            </p>
            <p className="mt-1 text-sm text-muted">
              Gọi ngay để được tư vấn
            </p>
          </a>

          {/* Email */}
          <a
            href="mailto:thanhle@gotechcom.com"
            className="group flex flex-col items-center rounded-2xl border border-border bg-white p-8 text-center transition-all hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <svg className="h-7 w-7" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-bold text-foreground">Email</h3>
            <p className="mt-2 text-base font-medium text-primary">
              thanhle@gotechcom.com
            </p>
            <p className="mt-1 text-sm text-muted">
              Gửi email để nhận báo giá
            </p>
          </a>

          {/* Address */}
          <div className="group flex flex-col items-center rounded-2xl border border-border bg-white p-8 text-center transition-all hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <svg className="h-7 w-7" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-bold text-foreground">
              Văn phòng
            </h3>
            <p className="mt-2 text-base font-medium text-foreground">
              Hà Nội, Việt Nam
            </p>
            <p className="mt-1 text-sm text-muted">
              Tầng 5, Số 1/120 Trường Chinh, Đống Đa
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-primary to-primary-dark p-8 text-center text-white md:p-12">
          <h3 className="text-2xl font-bold md:text-3xl">
            Sẵn sàng chuyển đổi số?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/80">
            Liên hệ ngay với đại diện <strong>Lê Cao Minh Thành</strong> để
            nhận tư vấn miễn phí và bắt đầu hành trình số hóa doanh nghiệp.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="tel:+84936900898"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
            >
              <svg className="h-5 w-5" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Gọi ngay: +84 936 900 898
            </a>
            <a
              href="mailto:thanhle@gotechcom.com"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              <svg className="h-5 w-5" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Gửi email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
