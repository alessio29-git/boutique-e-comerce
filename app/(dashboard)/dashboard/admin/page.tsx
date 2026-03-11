import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card } from "@/components/ui/card";

export default function AdminDashboardPage() {
  return (
    <DashboardLayout title="Admin Panel">
      <div className="grid gap-4 md:grid-cols-3">
        <Card><h3 className="font-semibold">Users</h3><p className="text-3xl">2,134</p></Card>
        <Card><h3 className="font-semibold">Open Jobs</h3><p className="text-3xl">486</p></Card>
        <Card><h3 className="font-semibold">Reports</h3><p className="text-3xl">19</p></Card>
      </div>
    </DashboardLayout>
  );
}
