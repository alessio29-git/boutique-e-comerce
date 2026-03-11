import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  return (
    <form className="w-full space-y-3 rounded-xl border bg-white p-6">
      <h1 className="text-2xl font-bold">Create account</h1>
      <Input placeholder="Full name" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <select className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
        <option>Company</option>
        <option>Freelancer</option>
      </select>
      <Button className="w-full">Sign up</Button>
    </form>
  );
}
