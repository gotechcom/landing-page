export default function Products() {
  return (
    <section id="products" className="bg-section-alt py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Sản phẩm
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Sản phẩm công nghệ{" "}
            <span className="text-primary">nổi bật</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Các nền tảng và sản phẩm được thiết kế để giải quyết bài toán thực
            tế của doanh nghiệp và người dùng Việt Nam.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* GoStore.vn */}
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-white p-8 transition-all hover:shadow-xl hover:shadow-primary/5 md:p-10">
            <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-primary/5 transition-transform group-hover:translate-x-4 group-hover:-translate-y-4" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white">
                  <svg className="h-7 w-7" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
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
                đám mây.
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
                      aria-hidden="true"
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
                <svg className="h-4 w-4" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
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
                  <svg className="h-7 w-7" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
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
                bông dễ thương.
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
                      aria-hidden="true"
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
                <svg className="h-4 w-4" fill="none" aria-hidden="true" stroke="currentColor" viewBox="0 0 24 24">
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
