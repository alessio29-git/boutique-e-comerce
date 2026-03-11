import { JobCard } from "@/components/marketing/job-card";
import { demoStore } from "@/lib/demo-store";

export default function BrowseJobsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-6 text-3xl font-bold">Browse Jobs</h1>
      <div className="mb-6 grid gap-3 md:grid-cols-3">
        <input placeholder="Search jobs" className="rounded-md border px-3 py-2" />
        <input placeholder="Category" className="rounded-md border px-3 py-2" />
        <input placeholder="Budget" className="rounded-md border px-3 py-2" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {demoStore.jobs.map((job) => (
          <JobCard key={job.id} job={{ ...job, companyName: "Demo Company" }} />
        ))}
      </div>
    </main>
  );
}
