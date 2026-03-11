import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card } from "@/components/ui/card";

export default function FreelancerDashboardPage() {
  return (
    <DashboardLayout title="Freelancer Dashboard">
      <div className="grid gap-4 md:grid-cols-3">
        <Card><h3 className="font-semibold">Active Applications</h3><p className="text-3xl">12</p></Card>
        <Card><h3 className="font-semibold">Contracts</h3><p className="text-3xl">4</p></Card>
        <Card><h3 className="font-semibold">Earnings</h3><p className="text-3xl">$8,240</p></Card>
      </div>
    </DashboardLayout>
  );
}
