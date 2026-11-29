import Link from "next/link"
import { ArrowRight, Check, Handshake } from "lucide-react"

const points = [
  "No upfront cost",
  "No sale, no fee",
  "Professional marketing",
  "Enquiries handled",
  "Viewings managed",
  "Negotiation handled",
  "Finance options for buyers",
  "Warranty option",
  "Delivery arranged",
]

export function HomeMarketAndSell() {
  return (
    <section className="bg-gray-50 py-10 sm:py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl border border-[#2563eb]/20 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[#2563eb]/10 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-3 py-1.5 text-sm font-bold text-white">
                  <Handshake className="h-4 w-4" /> Market &amp; Sell
                </span>

                <h2 className="mt-5 text-3xl font-bold text-foreground sm:text-4xl">We market and sell your car for you</h2>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Don&apos;t give away the gap between trade and retail just for convenience. We inspect, market and sell your car professionally so you can keep more of its value.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/market-and-sell#vehicle-details"
                    className="inline-flex h-12 items-center justify-center rounded-md border-2 border-[#1d4ed8] bg-[#2563eb] px-6 font-bold text-white shadow-md transition-colors hover:bg-[#1d4ed8]"
                  >
                    Start Market &amp; Sell <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  <Link
                    href="/market-and-sell#how-it-works"
                    className="inline-flex h-12 items-center justify-center rounded-md border-2 border-[#6711a4]/20 bg-[#6711a4]/5 px-6 font-bold text-[#6711a4] transition-colors hover:bg-[#6711a4]/10"
                  >
                    See how it works
                  </Link>
                </div>
              </div>

              <div className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {points.map((point) => (
                    <div key={point} className="flex items-start gap-2.5 rounded-xl bg-[#2563eb]/5 px-3.5 py-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm font-semibold leading-relaxed text-foreground">{point}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#6711a4]/15 bg-[#6711a4]/5 px-4 py-4">
                  <p className="font-bold text-foreground">Your job? Keep the car clean and make it available.</p>
                  <p className="mt-1 text-sm text-muted-foreground">We handle the selling.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
