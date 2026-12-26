import {
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function JobCard({ role }) {
  return (
    <article className="w-full rounded-3xl border border-neutral-200 bg-white p-5 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:p-6">

      {/* Job Information */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-neutral-500 sm:text-xs">
        <div className="flex items-center gap-2">
          <BriefcaseBusiness size={13} />
          <span>{role.type}</span>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={13} />
          <span>{role.location}</span>
        </div>

        <div className="flex items-center gap-2">
          <Users size={13} />
          <span>{role.experience}</span>
        </div>
      </div>

      {/* Job Title */}
      <h3 className="mt-4 text-lg font-bold tracking-tight text-ink-800 sm:text-xl">
        {role.title}
      </h3>

      {/* Posted Date */}
      <p className="mt-1.5 text-[11px] text-neutral-400 sm:text-xs">
        Posted {role.postedDate}
      </p>

      {/* Responsibilities */}
      <ul className="mt-4 space-y-2">
        {role.responsibilities.slice(0, 3).map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2 text-[11px] leading-relaxed text-neutral-600 sm:text-xs"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-300" />
            {item}
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link
          to={`/careers/${role.slug}`}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink-800 px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-brand-600"
        >
          View Role
          <ArrowRight size={15} />
        </Link>

        <span className="text-[11px] text-neutral-400 sm:text-xs">
          {role.seats} {role.seats === 1 ? "seat" : "seats"}
        </span>
      </div>
    </article>
  );
}