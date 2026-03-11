import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Freelancer } from "@/types";

export function FreelancerCard({ freelancer }: { freelancer: Freelancer }) {
  return (
    <Card>
      <h3 className="font-semibold">{freelancer.fullName}</h3>
      <p className="text-sm text-slate-600">{freelancer.title}</p>
      <p className="mt-2 text-sm">${freelancer.hourlyRate}/hr • {freelancer.availability}</p>
      <p className="text-sm text-amber-600">★ {freelancer.rating}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {freelancer.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}
      </div>
    </Card>
  );
}
