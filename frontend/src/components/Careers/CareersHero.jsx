import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CareersHeroImage from "../../assets/Careers/careers-hero.avif";

export default function CareersHero() {
    return (
        <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-neutral-900 px-5 py-10 sm:min-h-[480px] sm:px-8 lg:min-h-[520px]">
            {/* Background Image */}
            <img
                src={CareersHeroImage}
                alt="Team collaborating in the office"
                className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Content */}
            <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
                <span className="mb-4 text-xs font-medium tracking-wide text-white/80 sm:mb-5 sm:text-sm">
                    Careers
                </span>

                <h1 className="max-w-4xl text-4xl leading-[1.02] font-extrabold tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-[72px]">
                    Build Trips People
                    <br />
                    Can't Stop Talking About
                </h1>

                <Link
                    to="/contact-us"
                    className="mt-8 inline-flex cursor-pointer items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-all duration-300 hover:bg-brand-500 hover:text-white sm:mt-9"
                >
                    Contact us to pitch yourself
                    <ArrowRight size={17} />
                </Link>
            </div>
        </section>
    );
}