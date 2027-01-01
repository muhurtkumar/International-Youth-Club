import { Mail } from "lucide-react";

export default function SubmissionAssistance() {
  return (
    <section className="w-full border-b border-neutral-200 bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1800px]">
        <div className="flex flex-col gap-5 rounded-2xl bg-[#191919] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          {/* Assistance Information */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#333333] text-white sm:h-12 sm:w-12">
              <Mail size={20} strokeWidth={1.8} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white sm:text-base">
                Need Assistance?
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                Have questions about our submission process or need help with
                your article? We're here to help!
              </p>
            </div>
          </div>

          {/* Email Button */}
          <a
            href="mailto:tech@deshvideshtravels.com"
            className="inline-flex w-fit shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-[11px] font-semibold text-ink-800 transition-colors duration-300 hover:bg-brand-100 sm:self-center sm:px-5 sm:text-xs"
          >
            <Mail size={15} strokeWidth={1.8} />
            tech@deshvideshtravels.com
          </a>
        </div>
      </div>
    </section>
  );
}