import Link from "next/link";
import { FreelancerCard } from "@/components/marketing/freelancer-card";
import { JobCard } from "@/components/marketing/job-card";
import { Button } from "@/components/ui/button";
import { featuredFreelancers, featuredJobs } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-6 py-12">
      <section className="rounded-2xl bg-slate-900 p-10 text-white">
        <h1 className="text-4xl font-bold">Hire elite freelancers. Land premium projects.</h1>
        <p className="mt-4 max-w-2xl text-slate-200">A modern SaaS marketplace for companies and independent talent to collaborate, contract, and get paid.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/signup"><Button className="bg-white text-slate-900 hover:bg-slate-200">Start Free</Button></Link>
          <Link href="/browse/jobs"><Button variant="outline" className="border-slate-500 bg-transparent text-white">Browse Jobs</Button></Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Featured Jobs</h2>
        <div className="grid gap-4 md:grid-cols-2">{featuredJobs.map((job) => <JobCard key={job.id} job={job} />)}</div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Top Freelancers</h2>
        <div className="grid gap-4 md:grid-cols-2">{featuredFreelancers.map((f) => <FreelancerCard key={f.id} freelancer={f} />)}</div>
      </section>
    </main>
  );
}
