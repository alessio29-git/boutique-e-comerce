"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Message = {
  id: string;
  content: string;
};

export function MessagingPanel() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", content: "Hi Maya, can you start Monday?" },
    { id: "2", content: "Yes, I can start Monday and share a kickoff plan." },
  ]);
  const [text, setText] = useState("");

  async function sendMessage() {
    if (!text.trim()) return;
    const content = text;
    setText("");
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    if (res.ok) {
      const data = await res.json();
      setMessages((prev) => [{ id: data.id, content: data.content }, ...prev]);
    }
  }

  return (
    <Card className="grid gap-4 md:grid-cols-[240px_1fr]">
      <div className="border-r pr-4">
        <h3 className="mb-2 font-semibold">Conversations</h3>
        <div className="space-y-2 text-sm text-slate-600">
          <p>LaunchLayer ↔ Maya</p>
          <p>FlowPilot ↔ Amir</p>
        </div>
      </div>
      <div>
        <h3 className="mb-2 font-semibold">Chat</h3>
        <div className="space-y-2">
          {messages.map((m) => (
            <div key={m.id} className="rounded-md bg-slate-100 p-3 text-sm">{m.content}</div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message" />
          <Button type="button" onClick={sendMessage}>Send</Button>
        </div>
      </div>
    </Card>
  );
}
