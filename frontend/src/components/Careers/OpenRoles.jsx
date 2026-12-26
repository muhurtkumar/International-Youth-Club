import JobCard from "../ui/JobCard";

export const jobCategories = [
  {
    name: "Sales",
    roles: [
      {
        slug: "sales-associate-1",
        title: "Sales Associate",
        type: "Full Time",
        location: "On-Site",
        experience: "0–3 years",
        postedDate: "13 Nov 2026",
        seats: 2,
        responsibilities: [
          "Connect with online inquiries and transform them into bookings for our trips",
          "Achieve monthly sales targets and help grow our travel community",
          "Create strong relationships with travelers that keep them coming back",
          "Understand traveler preferences and recommend trips that fit their needs",
          "Follow up post-trip to collect reviews, feedback, and referrals",
          "Share details about destinations, itineraries, inclusions, and pricing",
          "Stay informed about trending destinations and competitor offerings",
          "Maintain accurate records of bookings, client interactions, and payments",
          "Help travelers navigate any issues professionally",
        ],
        whatYouBring: [
          "Stellar communication skills",
          "Passion for travel that inspires others",
          "Customer-first attitude with ability to make clients feel special",
          "Strong multitasking abilities and teamwork orientation",
          "Knowledge of the travel industry (preferred but not required)",
        ],

        whoThrivesHere: [
          "Individuals eager to learn and grow within the travel industry",
          "Passionate travel enthusiasts willing to learn from experiences",
          "Future entrepreneurs with vision and drive",
        ],
      },
      {
        slug: "sales-associate-2",
        title: "Sales Associate",
        type: "Full Time",
        location: "On-Site",
        experience: "0–3 years",
        postedDate: "13 Nov 2026",
        seats: 2,
        responsibilities: [
          "Connect with online inquiries and transform them into bookings for our trips",
          "Achieve monthly sales targets and help grow our travel community",
          "Create strong relationships with travelers that keep them coming back",
          "Understand traveler preferences and recommend trips that fit their needs",
          "Follow up post-trip to collect reviews, feedback, and referrals",
          "Share details about destinations, itineraries, inclusions, and pricing",
          "Stay informed about trending destinations and competitor offerings",
          "Maintain accurate records of bookings, client interactions, and payments",
          "Help travelers navigate any issues professionally",
        ],
      },
    ],
  },
];

export default function OpenRoles() {
  const totalRoles = jobCategories.reduce(
    (total, category) => total + category.roles.length,
    0
  );

  return (
    <section className="w-full bg-white px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-[1800px]">

        {/* Section Heading */}
        <div>
          <h2 className="text-4xl font-extrabold tracking-[-0.045em] text-ink-800 sm:text-5xl">
            Open <span className="text-brand-500">Roles</span>
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg">
            Looking for people who are as passionate about travel as we are,
            to join our team.
          </p>
        </div>

        {/* Job Categories */}
        <div className="mt-10 space-y-14">
          {jobCategories.map((category) => (
            <div key={category.name}>

              {/* Category Header */}
              <div className="mb-8 flex items-center justify-between gap-4 border-b border-neutral-200 pb-5">
                <h3 className="text-xl font-bold text-ink-800 sm:text-2xl">
                  {category.name}
                </h3>

                <span className="shrink-0 text-sm text-neutral-500 sm:text-base">
                  {category.roles.length}{" "}
                  {category.roles.length === 1 ? "role" : "roles"} open
                </span>
              </div>

              {/* Job Cards */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {category.roles.map((role) => (
                  <JobCard key={role.slug} role={role} />
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}