import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold text-slate-900">TalentBridge</Link>
        <nav className="hidden gap-6 text-sm text-slate-600 md:flex">
          <Link href="/how-it-works">How it works</Link>
          <Link href="/browse/jobs">Jobs</Link>
          <Link href="/browse/freelancers">Freelancers</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="flex gap-2">
          <Link href="/login"><Button variant="ghost">Login</Button></Link>
          <Link href="/signup"><Button>Get Started</Button></Link>
        </div>
      </div>
    </header>
  );
}
