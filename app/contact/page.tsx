import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import QuoteEstimator from "@/components/QuoteEstimator";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Vizag Elevators for a free site survey and quotation. Akkayyapalem, Visakhapatnam.",
};

export default function ContactPage() {
  return (
    <section className="px-5 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow mb-6">Floor 7</p>
        <h1 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">
          Let&apos;s talk about your building.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300">
          Whether it's a new installation, a repair, or an AMC renewal — reach out and
          we'll get back to you within one business day.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <div className="panel-brushed p-6">
              <MapPin className="text-brass" size={22} />
              <p className="mt-4 text-sm text-steel-300 leading-relaxed">{company.address.full}</p>
            </div>
            <div className="panel-brushed p-6">
              <Phone className="text-brass" size={22} />
              <div className="mt-4 space-y-1">
                {company.phones.map((p, i) => (
                  <a key={p} href={`tel:${company.phonesRaw[i]}`} className="block text-sm text-steel-300 hover:text-brass focus-ring">
                    {p}
                  </a>
                ))}
              </div>
            </div>
            <div className="panel-brushed p-6">
              <Mail className="text-brass" size={22} />
              <a href={`mailto:${company.email}`} className="mt-4 block text-sm text-steel-300 hover:text-brass focus-ring">
                {company.email}
              </a>
            </div>
            <div className="panel-brushed p-6">
              <Clock className="text-brass" size={22} />
              <p className="mt-4 text-sm text-steel-300">Mon – Sat: 9:30 AM – 7:00 PM</p>
              <p className="mt-1 text-sm text-signal">24/7 emergency support line</p>
            </div>
          </div>

          <div id="enquiry" className="panel-brushed p-8 sm:p-10 scroll-mt-24">
            <p className="eyebrow mb-6">Send an Enquiry</p>
            <EnquiryForm />
          </div>
        </div>

        <div className="mt-16">
          <QuoteEstimator />
        </div>

        <div className="mt-16 aspect-[21/9] w-full overflow-hidden border border-shaft-line">
          <iframe
            title="Vizag Elevators location map"
            src="https://www.google.com/maps?q=Akkayyapalem,+Visakhapatnam,+Andhra+Pradesh+530016&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
