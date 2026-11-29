const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  "@id": "https://www.eppingcarbuyer.com/#business",
  name: "Epping Car Buyer",
  url: "https://www.eppingcarbuyer.com",
  logo: "https://www.eppingcarbuyer.com/apple-touch-icon.png",
  telephone: "+441992367909",
  email: "henry@eppingcarbuyer.com",
  image: "https://www.eppingcarbuyer.com/images/inspection-car.jpg",
  description:
    "Managed Market & Sell car selling across Essex, Hertfordshire, Greater London, South Cambridgeshire and surrounding areas. No upfront cost, no sale, no fee.",
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Waltham Abbey",
    addressRegion: "Essex",
    addressCountry: "GB",
  },
  areaServed: ["Essex", "Hertfordshire", "South Cambridgeshire", "Greater London", "Bedfordshire", "Suffolk"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "10:00",
      closes: "16:00",
    },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      url: "https://www.eppingcarbuyer.com/market-and-sell",
      itemOffered: {
        "@type": "Service",
        name: "Market & Sell",
        serviceType: "Managed vehicle sales",
        description: "We market and sell your car for you, aiming closer to retail value than a trade sale. No upfront cost, no sale, no fee.",
      },
    },
  ],
}

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.eppingcarbuyer.com/#website",
  name: "Epping Car Buyer",
  url: "https://www.eppingcarbuyer.com",
  inLanguage: "en-GB",
  publisher: { "@id": "https://www.eppingcarbuyer.com/#business" },
}

export function LocalBusinessSchema() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
    </>
  )
}
