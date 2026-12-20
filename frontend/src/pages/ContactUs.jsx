import ContactForm from "../components/contact-us/ContactForm";
import ContactInfo from "../components/contact-us/ContactInfo";

export default function ContactUs() {
  return (
    <main>
      {/* Top heading band */}
      <section className="bg-white px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="mx-auto max-w-5xl">
          <h1
            className="font-extrabold leading-[1.06] tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2.5rem, 6.2vw, 5.25rem)" }}
          >
            Get In Touch With Us
          </h1>
          <p className="mx-auto mt-5 max-w-4xl text-base leading-relaxed text-neutral-600 sm:text-lg lg:text-xl">
            Have questions about our trips or planning your next getaway? We&apos;re here to
            help. <br className="hidden sm:block" />
            Reach out for inquiries, assistance, or travel advice.
          </p>
        </div>
      </section>

      {/* Two-column form & contact details section */}
      <section className="bg-neutral-100 px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </main>
  );
}
