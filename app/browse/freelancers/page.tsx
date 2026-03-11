import { FreelancerCard } from "@/components/marketing/freelancer-card";
import { featuredFreelancers } from "@/lib/mock-data";

export default function BrowseFreelancersPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-6 text-3xl font-bold">Browse Freelancers</h1>
      <div className="mb-6 grid gap-3 md:grid-cols-3">
        <input placeholder="Search skills" className="rounded-md border px-3 py-2" />
        <input placeholder="Hourly rate" className="rounded-md border px-3 py-2" />
        <input placeholder="Availability" className="rounded-md border px-3 py-2" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">{featuredFreelancers.map((f) => <FreelancerCard key={f.id} freelancer={f} />)}</div>
    </main>
  );
}
