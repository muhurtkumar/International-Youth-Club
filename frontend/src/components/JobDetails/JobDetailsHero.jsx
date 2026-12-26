import {
  ArrowLeft,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import CareersHeroImage from "../../assets/Careers/careers-hero.avif";

export default function JobDetailsHero({ role, team }) {
  return (
    <section className="relative flex min-h-[390px] w-full items-center justify-center overflow-hidden bg-neutral-900 px-5 py-8 text-white sm:min-h-[440px] sm:px-8 lg:min-h-[480px]">
      {/* Background Image */}
      <img
        src={CareersHeroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">

        {/* Back Button */}
        <Link
          to="/careers"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-neutral-900 sm:text-sm"
        >
          <ArrowLeft size={16} />
          Back to all roles
        </Link>

        {/* Department */}
        <p className="mt-5 text-sm font-medium text-white/80 sm:text-base">
          Team {team}
        </p>

        {/* Job Title */}
        <h1 className="mt-2 text-4xl leading-[1.05] font-extrabold tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-[72px]">
          {role.title}
        </h1>

        {/* Job Information */}
        <div className="mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-white/80 sm:text-sm">
          <div className="flex items-center gap-2">
            <CalendarDays size={16} />
            <span>Posted {role.postedDate}</span>
          </div>

          <div className="flex items-center gap-2">
            <BriefcaseBusiness size={16} />
            <span>{role.type}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{role.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <Users size={16} />
            <span>{role.experience}</span>
          </div>
        </div>

        {/* Available Seats */}
        <div className="mt-4 rounded-full border border-white/30 px-5 py-2 text-xs text-white/90 sm:text-sm">
          {role.seats} {role.seats === 1 ? "seat" : "seats"} open
        </div>

      </div>
    </section>
  );
}