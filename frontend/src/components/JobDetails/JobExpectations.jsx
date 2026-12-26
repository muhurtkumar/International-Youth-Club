import { Check, ArrowRight } from "lucide-react";

const APPLICATION_EMAIL = "testerweb2909@gmail.com";

export default function JobExpectations({ role }) {
  const whatYouBring = role.whatYouBring || [];
  const whoThrivesHere = role.whoThrivesHere || [];

  const emailSubject = encodeURIComponent(
    `Application – ${role.title}`
  );

  return (
    <section className="w-full bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-14">
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,2.2fr)_minmax(320px,0.9fr)] lg:gap-14">

        {/* Main Content */}
        <div>
          <p className="mb-2 text-[10px] font-medium text-neutral-500 sm:text-xs">
            Who we're looking for
          </p>

          <h2 className="max-w-5xl text-2xl leading-[1.1] font-extrabold tracking-[-0.04em] text-ink-800 sm:text-3xl lg:text-[42px]">
            Bring Your Instincts.{" "}
            <span className="text-brand-500">
              We'll Fuel Your Momentum.
            </span>
          </h2>

          {/* Expectations */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* What You Bring */}
            <div className="rounded-3xl border border-neutral-200 p-5 sm:p-6">
              <h3 className="text-sm font-bold text-ink-800 sm:text-base">
                What you bring
              </h3>

              <ul className="mt-4 space-y-3">
                {whatYouBring.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-600 sm:text-sm"
                  >
                    <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-800" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who Thrives Here */}
            <div className="rounded-3xl border border-neutral-200 p-5 sm:p-6">
              <h3 className="text-sm font-bold text-ink-800 sm:text-base">
                Who thrives here
              </h3>

              <ul className="mt-4 space-y-3">
                {whoThrivesHere.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-600 sm:text-sm"
                  >
                    <Check
                      size={14}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-brand-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Apply Card */}
        <aside className="rounded-3xl bg-[#191919] p-5 text-white sm:p-6 lg:mt-0">
        <p className="text-[9px] font-medium text-white/60 sm:text-[10px]">
            Ready to apply?
        </p>

        <p className="mt-3 text-xs leading-relaxed text-white/90 sm:text-[13px]">
            Send your resume, socials, and a note about why you're perfect
            for this.
        </p>

        <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${APPLICATION_EMAIL}&su=${emailSubject}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-ink-800 transition-all duration-300 hover:bg-brand-500 hover:text-white"
            >
            Apply via email
            <ArrowRight size={13} />
        </a>

        <p className="mt-3 break-words text-[9px] leading-relaxed text-white/40 sm:text-[10px]">
            Subject: "Application – {role.title}"
        </p>
        </aside>

      </div>
    </section>
  );
}