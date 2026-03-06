export default function Footer() {
  return (
    <footer className="border-t border-border bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold text-lg">
                G
              </div>
              <span className="text-xl font-bold text-foreground">
                GoTech<span className="text-primary">Com</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Công ty Cổ phần Công nghệ GoTechCom — đối tác công nghệ đáng tin
              cậy cho doanh nghiệp vừa và nhỏ tại Việt Nam từ năm 2015.
            </p>
            <p className="mt-3 text-sm text-muted">
              MST: 0107123893 · GOTC CO.,LTD
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Sản phẩm
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="https://gostore.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  GoStore.vn
                </a>
              </li>
              <li>
                <a
                  href="https://betinyai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  BetinyAI
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Liên hệ
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="tel:+84936900898"
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  +84 936 900 898
                </a>
              </li>
              <li>
                <a
                  href="mailto:thanhle@gotechcom.com"
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  thanhle@gotechcom.com
                </a>
              </li>
              <li className="text-sm text-muted">
                Tầng 5, Số 1/120 Trường Chinh,
                <br />
                Đống Đa, Hà Nội
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} GoTechCom. Tất cả quyền được bảo
            lưu.
          </p>
        </div>
      </div>
    </footer>
  );
}
