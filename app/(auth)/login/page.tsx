import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <form className="w-full space-y-3 rounded-xl border bg-white p-6">
      <h1 className="text-2xl font-bold">Login</h1>
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Button className="w-full">Sign in</Button>
    </form>
  );
}
