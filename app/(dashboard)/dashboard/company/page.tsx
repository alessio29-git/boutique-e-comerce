import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { MessagingPanel } from "@/components/dashboard/messaging-panel";
import { JobPostForm } from "@/components/forms/job-post-form";

export default function CompanyDashboardPage() {
  return (
    <DashboardLayout title="Company Dashboard">
      <div className="grid gap-6">
        <JobPostForm />
        <MessagingPanel />
      </div>
    </DashboardLayout>
  );
}
