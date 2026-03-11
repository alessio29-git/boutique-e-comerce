import Link from "next/link";

export function DashboardLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 md:grid-cols-[220px_1fr]">
        <aside className="rounded-xl border bg-white p-4">
          <h2 className="mb-4 font-semibold">Dashboard</h2>
          <div className="space-y-2 text-sm text-slate-600">
            <Link href="/dashboard/company" className="block">Company</Link>
            <Link href="/dashboard/freelancer" className="block">Freelancer</Link>
            <Link href="/dashboard/admin" className="block">Admin</Link>
          </div>
        </aside>
        <main>
          <h1 className="mb-4 text-2xl font-bold">{title}</h1>
          {children}
        </main>
      </div>
    </div>
  );
}
