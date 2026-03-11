"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function JobPostForm() {
  const [status, setStatus] = useState<string>("");

  async function onSubmit(formData: FormData) {
    setStatus("Publishing...");
    const payload = {
      title: String(formData.get("title") || ""),
      category: String(formData.get("category") || ""),
      budgetMin: Number(formData.get("budgetMin") || 0),
      budgetMax: Number(formData.get("budgetMax") || 0),
      description: String(formData.get("description") || ""),
      skills: String(formData.get("skills") || ""),
    };

    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(res.ok ? "Job published successfully." : "Failed to publish job.");
  }

  return (
    <form action={onSubmit} className="space-y-3 rounded-xl border bg-white p-6">
      <Input name="title" placeholder="Job title" required />
      <Input name="category" placeholder="Category (Design, Development...)" required />
      <div className="grid grid-cols-2 gap-3">
        <Input name="budgetMin" type="number" placeholder="Budget min" required />
        <Input name="budgetMax" type="number" placeholder="Budget max" required />
      </div>
      <Textarea name="description" placeholder="Describe your project goals and requirements" rows={5} required />
      <Input name="skills" placeholder="Skills (comma separated)" />
      <Button type="submit">Publish Job</Button>
      {status ? <p className="text-sm text-slate-600">{status}</p> : null}
    </form>
  );
}
