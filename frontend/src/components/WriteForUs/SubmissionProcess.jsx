export default function SubmissionProcess() {
  const steps = [
    {
      number: "1",
      title: "Read Guidelines & Explore",
      description:
        "Carefully read through our guidelines and check out our existing blogs for content inspiration and style understanding",
    },
    {
      number: "2",
      title: "Submit Full Article",
      description:
        "Submit your complete article with all necessary assets (images, references) attached to our email and wait for our response",
    },
    {
      number: "3",
      title: "Review & Feedback",
      description:
        "Wait 7–14 business days for our response. We'll review, suggest corrections if needed, or approve for publication. Reply if you have doubts",
    },
    {
      number: "4",
      title: "Publish & Get Credit",
      description:
        "Once approved, your article goes live on our platform and you receive full author credit with proper attribution",
    },
  ];

  return (
    <section className="w-full border-b border-neutral-200 bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1800px]">
        {/* Section Introduction */}
        <div>
          <p className="text-[11px] font-medium text-neutral-500 sm:text-xs">
            Process
          </p>

          <h2 className="mt-3 text-xl leading-tight font-extrabold tracking-[-0.045em] text-ink-800 sm:text-2xl md:text-3xl lg:text-[40px]">
            Submission Process
          </h2>
        </div>

        {/* Submission Steps */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-neutral-200 bg-white p-3 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:p-4"
            >
              {/* Step Number */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#191919] text-sm font-bold text-white">
                {step.number}
              </div>

              {/* Step Title */}
              <h3 className="mt-3 text-sm font-bold text-ink-800 sm:text-base">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                {step.description}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}