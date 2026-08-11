import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://gotechcom.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GoTechCom — Giải pháp công nghệ toàn diện cho doanh nghiệp",
    template: "%s | GoTechCom",
  },
  description:
    "Công ty Cổ phần Công nghệ GoTechCom (GOTC) — chuyên cung cấp phần mềm quản lý bán hàng GoStore.vn, trợ lý AI BetinyAI, dịch vụ tư vấn AI, phát triển hạ tầng công nghệ và phần mềm theo yêu cầu cho doanh nghiệp vừa và nhỏ tại Việt Nam từ năm 2015.",
  keywords: [
    "GoTechCom",
    "GOTC",
    "công ty công nghệ",
    "phần mềm quản lý bán hàng",
    "GoStore",
    "BetinyAI",
    "trợ lý AI",
    "tư vấn AI",
    "phát triển phần mềm",
    "chuyển đổi số",
    "doanh nghiệp vừa và nhỏ",
    "giải pháp công nghệ",
    "Hà Nội",
    "Việt Nam",
  ],
  authors: [{ name: "GoTechCom", url: siteUrl }],
  creator: "GoTechCom",
  publisher: "Công ty Cổ phần Công nghệ GoTechCom",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteUrl,
    siteName: "GoTechCom",
    title: "GoTechCom — Giải pháp công nghệ toàn diện cho doanh nghiệp",
    description:
      "Chuyên cung cấp phần mềm quản lý bán hàng, trợ lý AI, dịch vụ tư vấn AI và phát triển phần mềm cho doanh nghiệp vừa và nhỏ tại Việt Nam.",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "GoTechCom — Giải pháp công nghệ toàn diện cho doanh nghiệp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoTechCom — Giải pháp công nghệ toàn diện cho doanh nghiệp",
    description:
      "Chuyên cung cấp phần mềm quản lý bán hàng, trợ lý AI, dịch vụ tư vấn AI và phát triển phần mềm cho doanh nghiệp vừa và nhỏ.",
    images: ["/api/og"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://cloud.umami.is" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Umami Analytics - self-hosted free analytics */}
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="REPLACE_WITH_YOUR_UMAMI_WEBSITE_ID"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
