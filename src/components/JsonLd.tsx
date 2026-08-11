export default function JsonLd() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Công ty Cổ phần Công nghệ GoTechCom",
    alternateName: "GOTC CO.,LTD",
    url: "https://gotechcom.com",
    foundingDate: "2015-11-18",
    taxID: "0107123893",
    description:
      "Công ty công nghệ chuyên cung cấp giải pháp phần mềm, nền tảng quản lý bán hàng, trợ lý AI và dịch vụ tư vấn chuyển đổi số cho doanh nghiệp vừa và nhỏ tại Việt Nam.",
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
    areaServed: {
      "@type": "Country",
      name: "Việt Nam",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Sản phẩm và Dịch vụ GoTechCom",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "SoftwareApplication",
            name: "GoStore.vn",
            description: "Nền tảng quản lý bán hàng đa kênh",
            applicationCategory: "BusinessApplication",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "SoftwareApplication",
            name: "BetinyAI",
            description: "Trợ lý AI giáo dục cho trẻ em",
            applicationCategory: "EducationalApplication",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tư vấn giải pháp AI",
            description:
              "Tư vấn ứng dụng trí tuệ nhân tạo cho doanh nghiệp",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Phát triển hạ tầng công nghệ",
            description: "Thiết kế và xây dựng hạ tầng cloud, DevOps",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Phát triển phần mềm theo yêu cầu",
            description:
              "Thiết kế và phát triển phần mềm, ứng dụng web, mobile app",
          },
        },
      ],
    },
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "GoTechCom cung cấp những giải pháp gì?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GoTechCom cung cấp phần mềm quản lý bán hàng GoStore.vn, trợ lý AI BetinyAI, dịch vụ tư vấn AI, phát triển hạ tầng công nghệ và phát triển phần mềm theo yêu cầu.",
        },
      },
      {
        "@type": "Question",
        name: "GoStore.vn phù hợp với loại hình doanh nghiệp nào?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "GoStore.vn phù hợp với chuỗi cửa hàng, nhà hàng, siêu thị, thời trang, mỹ phẩm, điện máy, nhà thuốc và nhiều loại hình bán lẻ khác.",
        },
      },
      {
        "@type": "Question",
        name: "BetinyAI có an toàn cho trẻ em không?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "BetinyAI được thiết kế đặc biệt an toàn cho trẻ em: không màn hình, tuân thủ COPPA và GDPR, có kiểm soát nội dung và bảo mật tuyệt đối.",
        },
      },
      {
        "@type": "Question",
        name: "GoTechCom có hỗ trợ doanh nghiệp ở tỉnh không?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Có, GoTechCom cung cấp dịch vụ trên toàn quốc. Với nền tảng điện toán đám mây, doanh nghiệp ở bất kỳ đâu đều có thể sử dụng các giải pháp của chúng tôi.",
        },
      },
      {
        "@type": "Question",
        name: "Làm thế nào để bắt đầu sử dụng dịch vụ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Quý khách có thể liên hệ qua số điện thoại +84 936 900 898 hoặc email thanhle@gotechcom.com để được tư vấn miễn phí và demo sản phẩm.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
