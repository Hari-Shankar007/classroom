"use client";

import { useMemo, useState } from "react";
import { Hand, Megaphone, MicOff, Send, UserMinus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function ClassroomRoom({ code }: { code: string }) {
  const [messages, setMessages] = useState([
    { sender: "Coach Arjun", body: "Welcome. Keep your boards ready for endgame practice." },
    { sender: "Aarav", body: "Ready, coach." }
  ]);
  const [text, setText] = useState("");
  const participants = useMemo(() => ["Coach Arjun", "Aarav", "Mira", "Ishaan", "Riya"], []);

  return (
    <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
      <Card>
        <CardHeader>
          <CardTitle>Room {code}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="min-h-[320px] rounded-lg border bg-muted p-4">
            <div className="grid h-full place-items-center rounded-md border border-dashed bg-background text-center">
              <div>
                <div className="text-2xl font-semibold">Live analysis board</div>
                <p className="mt-2 text-sm text-muted-foreground">Socket.IO events sync room presence, chat, announcements, and raise-hand state.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button>
              <Megaphone className="h-4 w-4" />
              Announce
            </Button>
            <Button variant="outline">
              <Hand className="h-4 w-4" />
              Raise hand
            </Button>
            <Button variant="outline">
              <MicOff className="h-4 w-4" />
              Mute chat
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Class chat and presence</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {participants.map((participant) => (
              <div key={participant} className="flex items-center justify-between rounded-md border p-2 text-sm">
                <span>{participant}</span>
                <Button variant="ghost" size="icon" aria-label={`Remove ${participant}`}>
                  <UserMinus className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <div className="h-64 space-y-2 overflow-y-auto rounded-md border p-3">
            {messages.map((message, index) => (
              <div key={`${message.sender}-${index}`} className="text-sm">
                <span className="font-medium">{message.sender}: </span>
                <span className="text-muted-foreground">{message.body}</span>
              </div>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (!text.trim()) return;
              setMessages((current) => [...current, { sender: "You", body: text }]);
              setText("");
            }}
          >
            <Input value={text} onChange={(event) => setText(event.target.value)} placeholder="Message the room" />
            <Button size="icon" aria-label="Send">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
