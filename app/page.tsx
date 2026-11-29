import { Metadata } from "next"
import { HeroSection } from "@/components/hero-section"
import { HomeMarketAndSell } from "@/components/home-market-and-sell"
import { AreasWeCover } from "@/components/areas-we-cover"
import { ContactSection } from "@/components/contact-section"

const title = "Market & Sell Your Car | Epping Car Buyer"
const description =
  "We market and sell your car for you, aiming closer to retail value than a trade sale. No upfront cost, no sale, no fee. Covering Essex, Herts and London."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    images: ["/images/inspection-car.jpg"],
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <HomeMarketAndSell />
      <AreasWeCover />
      <ContactSection />
    </div>
  )
}
