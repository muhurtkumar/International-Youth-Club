import { useState } from "react";
import { ChevronsRight, CheckCircle2 } from "lucide-react";

const INITIAL = {
  fullName: "",
  email: "",
  phone: "",
  interest: "",
  callback: false,
};

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  const digits = values.phone.replace(/[\s\-()]/g, "");
  if (!digits || !/^\+?\d{10,15}$/.test(digits)) {
    errors.phone = "Enter a valid 10-digit number or +country code.";
  }
  if (!values.interest.trim()) {
    errors.interest = "Please tell us briefly what you're interested in.";
  }
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (field) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmittedName(values.fullName.trim());
    setErrors({});
    setValues(INITIAL);
  };

  return (
    <div className="flex h-full flex-col rounded-xl border border-neutral-300 bg-white p-6 sm:p-8">
      {submittedName ? (
        <div
          role="status"
          className="flex flex-1 flex-col items-start justify-center py-10"
        >
          <CheckCircle2 size={40} className="text-brand-600" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-bold text-neutral-900">
            Thanks, {submittedName}!
          </h2>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-neutral-600">
            Your inquiry has been received. Our travel team will get back to you shortly
            on the email or phone number you shared.
          </p>
          <button
            type="button"
            onClick={() => setSubmittedName("")}
            className="mt-6 inline-flex whitespace-nowrap items-center justify-center rounded-full bg-[#141414] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-700"
          >
            Send Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col">
          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-neutral-800"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={values.fullName}
                onChange={handleChange("fullName")}
                placeholder="Full Name"
                aria-invalid={Boolean(errors.fullName)}
                className={`mt-1.5 w-full rounded-md border bg-neutral-100 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-500 transition-colors focus:bg-white focus:outline-none ${
                  errors.fullName
                    ? "border-red-500 focus:border-red-500"
                    : "border-neutral-400/80 focus:border-brand-600"
                }`}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-neutral-800"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={values.email}
                onChange={handleChange("email")}
                placeholder="Email Address"
                aria-invalid={Boolean(errors.email)}
                className={`mt-1.5 w-full rounded-md border bg-neutral-100 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-500 transition-colors focus:bg-white focus:outline-none ${
                  errors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-neutral-400/80 focus:border-brand-600"
                }`}
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Contact Number */}
            <div>
              <label
                htmlFor="contact-phone"
                className="block text-sm font-medium text-neutral-800"
              >
                Contact Number
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={values.phone}
                onChange={handleChange("phone")}
                placeholder="10-digit number or +country code"
                aria-invalid={Boolean(errors.phone)}
                className={`mt-1.5 w-full rounded-md border bg-neutral-100 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-500 transition-colors focus:bg-white focus:outline-none ${
                  errors.phone
                    ? "border-red-500 focus:border-red-500"
                    : "border-neutral-400/80 focus:border-brand-600"
                }`}
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Interest message */}
            <div>
              <label
                htmlFor="contact-interest"
                className="block text-sm font-medium text-neutral-800"
              >
                What are you interested in?
              </label>
              <textarea
                id="contact-interest"
                rows={4}
                value={values.interest}
                onChange={handleChange("interest")}
                placeholder="Share more about what you are interested in"
                aria-invalid={Boolean(errors.interest)}
                className={`mt-1.5 w-full resize-y rounded-md border bg-neutral-100 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-500 transition-colors focus:bg-white focus:outline-none ${
                  errors.interest
                    ? "border-red-500 focus:border-red-500"
                    : "border-neutral-400/80 focus:border-brand-600"
                }`}
              />
              {errors.interest && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.interest}
                </p>
              )}
            </div>

            {/* Callback checkbox */}
            <div className="pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-neutral-800">
                <span>Are you expecting a callback?</span>
                <input
                  type="checkbox"
                  checked={values.callback}
                  onChange={handleChange("callback")}
                  className="h-4 w-4 rounded border-neutral-400 text-brand-600 accent-brand-600 focus:ring-brand-500"
                />
              </label>
            </div>
          </div>

          <hr className="my-5 border-neutral-300" />

          <div>
            <button
              type="submit"
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-[#141414] px-7 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              Submit Request
              <ChevronsRight size={16} />
            </button>

            <p className="mt-4 text-xs leading-relaxed text-neutral-600">
              By submitting this form, I confirm that I have read and understood the{" "}
              <a
                href="/privacy"
                className="font-medium text-neutral-900 underline decoration-neutral-400 underline-offset-2 transition-colors hover:text-brand-700"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
