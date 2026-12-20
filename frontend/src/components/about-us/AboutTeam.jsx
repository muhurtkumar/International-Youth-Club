function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const INSTAGRAM_URL =
  "https://www.instagram.com/internationalyouthclub?lqvp=MWNrc2o3ZWZ5bXRidw%3D%3D";

const teamMembers = [
  {
    name: "Sanyam Sharma",
    role: "CEO, Founder",
    image: "/about-us/team-sanyam.jpg",
    initials: "SS",
    instagram: INSTAGRAM_URL,
  },
  {
    name: "Sourabh Singh",
    role: "CTO, Founder",
    image: "/about-us/team-sourabh.jpg",
    initials: "SS",
    instagram: INSTAGRAM_URL,
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Nitisha",
    role: "Creatives Head",
    image: "/about-us/team-nitisha.jpg",
    initials: "N",
    instagram: INSTAGRAM_URL,
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Akhil Rana",
    role: "Branding & Social",
    image: "/about-us/team-akhil.jpg",
    initials: "AR",
    instagram: INSTAGRAM_URL,
  },
  {
    name: "Aman Sharma",
    role: "Accounts Executive Head",
    image: null,
    initials: "AS",
    instagram: INSTAGRAM_URL,
    linkedin: "https://www.linkedin.com",
  },
];

export default function AboutTeam() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header row */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2
              className="font-extrabold leading-[1.1] tracking-tight text-neutral-950"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
            >
              The People Behind{" "}
              <span className="relative inline-block text-brand-600">
                IYT
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-brand-400"
                />
              </span>
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-neutral-600">
              built by people who understand travel from both sides, as planners and as
              travellers.
            </p>
          </div>

          <a
            href="/careers"
            className="inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-[#141414] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            Join The Team
          </a>
        </div>

        {/* Team grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-900"
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover grayscale transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-700 via-neutral-800 to-neutral-950">
                  <span
                    aria-hidden="true"
                    className="select-none font-display text-7xl font-semibold italic tracking-tight text-white/20"
                  >
                    {member.initials}
                  </span>
                </div>
              )}

              {/* Bottom legibility scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
              />

              {/* Bottom details row */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold leading-snug">{member.name}</h3>
                  <p className="truncate text-xs text-neutral-300">{member.role}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 text-white/85">
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on Instagram`}
                      className="transition-colors duration-150 hover:text-brand-400"
                    >
                      <InstagramIcon size={17} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="transition-colors duration-150 hover:text-brand-400"
                    >
                      <LinkedInIcon size={17} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
