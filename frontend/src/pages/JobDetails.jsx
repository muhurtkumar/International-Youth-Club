import { useParams } from "react-router-dom";
import JobDetailsHero from "../components/JobDetails/JobDetailsHero";
import JobRoleSnapshot from "../components/JobDetails/JobRoleSnapshot";
import JobResponsibilities from "../components/JobDetails/JobResponsibilities";
import JobExpectations from "../components/JobDetails/JobExpectations";
import { jobCategories } from "../components/Careers/OpenRoles";

export default function JobDetails() {
  const { jobSlug } = useParams();

  // Find the selected job and its department
  const selectedJob = jobCategories
    .flatMap((category) =>
      category.roles.map((role) => ({
        ...role,
        team: category.name,
      }))
    )
    .find((role) => role.slug === jobSlug);

  // Handle invalid job URLs
  if (!selectedJob) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-5">
        <p className="text-lg font-semibold text-neutral-600">
          Job opening not found.
        </p>
      </div>
    );
  }

  return (
    <>
      <JobDetailsHero role={selectedJob} team={selectedJob.team} />
      <JobRoleSnapshot role={selectedJob} team={selectedJob.team} />
      <JobResponsibilities role={selectedJob} />
      <JobExpectations role={selectedJob} />
    </>
  );
}