import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Job } from "@/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">{job.title}</h3>
        <Badge>{job.category}</Badge>
      </div>
      <p className="text-sm text-slate-600">{job.description}</p>
      <p className="mt-3 text-sm font-medium">{job.companyName}</p>
      <p className="text-sm text-slate-500">${job.budgetMin} - ${job.budgetMax}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {job.skills.map((skill) => (
          <Badge key={skill} className="bg-slate-900 text-white">{skill}</Badge>
        ))}
      </div>
    </Card>
  );
}
