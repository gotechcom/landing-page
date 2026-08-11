export default function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Công ty Cổ phần Công nghệ GoTechCom",
    alternateName: "GOTC CO.,LTD",
    url: "https://gotechcom.com",
    foundingDate: "2015-11-18",
    taxID: "0107123893",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tầng 5, Số 1/120 Trường Chinh, Phường Phương Mai",
      addressLocality: "Quận Đống Đa",
      addressRegion: "Hà Nội",
      addressCountry: "VN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+84-936-900-898",
      email: "thanhle@gotechcom.com",
      contactType: "sales",
      availableLanguage: ["Vietnamese", "English"],
    },
    sameAs: [],
    description:
      "Công ty công nghệ chuyên cung cấp giải pháp phần mềm, nền tảng quản lý bán hàng, trợ lý AI và dịch vụ tư vấn chuyển đổi số cho doanh nghiệp vừa và nhỏ tại Việt Nam.",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GoTechCom",
    url: "https://gotechcom.com",
    publisher: {
      "@type": "Organization",
      name: "Công ty Cổ phần Công nghệ GoTechCom",
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Công ty Cổ phần Công nghệ GoTechCom",
    image: "https://gotechcom.com/og-image.png",
    url: "https://gotechcom.com",
    telephone: "+84-936-900-898",
    email: "thanhle@gotechcom.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tầng 5, Số 1/120 Trường Chinh, Phường Phương Mai",
      addressLocality: "Quận Đống Đa",
      addressRegion: "Hà Nội",
      postalCode: "100000",
      addressCountry: "VN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:30",
        closes: "17:30",
      },
    ],
    priceRange: "$$",
  };

  const goStoreProductSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "GoStore.vn - Phần mềm quản lý bán hàng",
    description:
      "Nền tảng quản lý bán hàng đa kênh kết hợp POS, website thương mại điện tử và công cụ marketing trên đám mây.",
    brand: { "@type": "Brand", name: "GoStore" },
    url: "https://gostore.vn",
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      availability: "https://schema.org/InStock",
    },
    category: "Phần mềm quản lý bán hàng",
  };

  const betinyAIProductSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "BetinyAI - Trợ lý AI cho trẻ em",
    description:
      "Trợ lý AI không màn hình dành cho trẻ em, kết hợp tương tác giọng nói, giáo dục cá nhân hóa trong hình dáng đồ chơi nhồi bông.",
    brand: { "@type": "Brand", name: "BetinyAI" },
    url: "https://betinyai.com",
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      availability: "https://schema.org/InStock",
    },
    category: "Đồ chơi giáo dục AI",
  };

  const aiConsultingServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: { "@type": "Organization", name: "GoTechCom" },
    areaServed: { "@type": "Country", name: "Vietnam" },
    serviceType: "Tư vấn giải pháp AI",
    description:
      "Tư vấn và hỗ trợ doanh nghiệp ứng dụng trí tuệ nhân tạo vào quy trình vận hành, marketing, chăm sóc khách hàng.",
  };

  const infrastructureServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: { "@type": "Organization", name: "GoTechCom" },
    areaServed: { "@type": "Country", name: "Vietnam" },
    serviceType: "Phát triển hạ tầng công nghệ",
    description:
      "Thiết kế, xây dựng và tối ưu hạ tầng công nghệ cho doanh nghiệp, từ hệ thống cloud, server đến kiến trúc microservices.",
  };

  const softwareDevServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: { "@type": "Organization", name: "GoTechCom" },
    areaServed: { "@type": "Country", name: "Vietnam" },
    serviceType: "Phát triển phần mềm theo yêu cầu",
    description:
      "Thiết kế và phát triển phần mềm, ứng dụng web, mobile app theo yêu cầu riêng biệt của từng doanh nghiệp và dự án.",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: "https://gotechcom.com",
      },
    ],
  };

  const schemas = [
    organizationSchema,
    websiteSchema,
    localBusinessSchema,
    goStoreProductSchema,
    betinyAIProductSchema,
    aiConsultingServiceSchema,
    infrastructureServiceSchema,
    softwareDevServiceSchema,
    breadcrumbSchema,
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
