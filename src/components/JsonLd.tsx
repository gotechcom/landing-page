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
    url: "https://gotechcom.com",
    telephone: "+84-936-900-898",
    email: "thanhle@gotechcom.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tầng 5, Số 1/120 Trường Chinh, Phường Phương Mai",
      addressLocality: "Quận Đống Đa",
      addressRegion: "Hà Nội",
      addressCountry: "VN",
    },
    openingHours: "Mo-Fr 08:30-17:30",
  };

  const goStoreSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "GoStore.vn",
    description:
      "Nền tảng quản lý bán hàng đa kênh toàn diện kết hợp POS, website thương mại điện tử và công cụ hỗ trợ khách hàng trên nền tảng điện toán đám mây.",
    url: "https://gostore.vn",
    brand: {
      "@type": "Brand",
      name: "GoTechCom",
    },
    category: "Phần mềm quản lý bán hàng",
  };

  const betinyAISchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "BetinyAI",
    description:
      "Trợ lý AI không màn hình dành cho trẻ em, kết hợp tương tác giọng nói tự nhiên, giáo dục cá nhân hóa và bảo mật tuyệt đối trong hình dáng đồ chơi nhồi bông.",
    url: "https://betinyai.com",
    brand: {
      "@type": "Brand",
      name: "GoTechCom",
    },
    category: "Trợ lý AI cho doanh nghiệp",
  };

  const aiConsultingServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Tư vấn AI và chuyển đổi số",
    description:
      "Tư vấn và hỗ trợ doanh nghiệp ứng dụng trí tuệ nhân tạo vào quy trình vận hành, marketing, chăm sóc khách hàng và tự động hóa nghiệp vụ.",
    provider: {
      "@type": "Organization",
      name: "Công ty Cổ phần Công nghệ GoTechCom",
    },
  };

  const infrastructureServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Phát triển hạ tầng công nghệ",
    description:
      "Thiết kế, xây dựng và tối ưu hạ tầng công nghệ cho doanh nghiệp và đối tác, từ hệ thống cloud, server đến kiến trúc microservices.",
    provider: {
      "@type": "Organization",
      name: "Công ty Cổ phần Công nghệ GoTechCom",
    },
  };

  const customSoftwareServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Phát triển phần mềm theo yêu cầu",
    description:
      "Thiết kế và phát triển phần mềm, ứng dụng web, mobile app theo yêu cầu riêng biệt của từng doanh nghiệp và dự án.",
    provider: {
      "@type": "Organization",
      name: "Công ty Cổ phần Công nghệ GoTechCom",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(goStoreSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(betinyAISchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiConsultingServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(infrastructureServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(customSoftwareServiceSchema) }}
      />
    </>
  );
}
