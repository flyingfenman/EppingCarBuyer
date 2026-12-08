import { Mail } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

export function ContactSection() {
  return (
    <section id="contact" className="bg-gradient-to-b from-muted/30 to-background px-4 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="mb-8 space-y-3 text-center sm:mb-12 sm:space-y-4">
          <h2 className="text-4xl font-bold sm:text-5xl">Get In Touch</h2>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Questions about Market &amp; Sell? Send us a message or an email.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[3fr_2fr]">
          <ContactForm headingLevel="h3" />

          <div className="rounded-3xl border-2 border-primary/20 bg-white p-6 text-center shadow-sm sm:p-8">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <Mail className="h-10 w-10 text-primary" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-2xl font-bold">Prefer email?</h3>
            <p className="mt-2 text-lg text-muted-foreground">
              Send us photos and details of the vehicle for a quick response.
            </p>
            <a
              href="mailto:henry@eppingcarbuyer.com"
              className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-lg font-bold text-primary-foreground shadow-lg transition hover:bg-primary/90"
            >
              <Mail className="h-5 w-5" aria-hidden="true" /> Email Henry
            </a>
            <p className="mt-3 text-base text-muted-foreground">henry@eppingcarbuyer.com</p>
          </div>
        </div>
      </div>
    </section>
  )
}
