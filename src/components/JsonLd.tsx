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
    </>
  );
}
