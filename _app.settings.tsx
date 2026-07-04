import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bot, Send, Mic, Sparkles, Plane, FileText, Clock, DollarSign, HeartPulse, HelpCircle } from "lucide-react";

export const Route = createFileRoute("/_app/assistant")({
  head: () => ({ meta: [{ title: "AI Assistant — HR Genie" }] }),
  component: AssistantPage,
});

type Msg = { role: "user" | "bot"; text: string; time: string };

const suggestions = [
  { icon: Plane, label: "Apply for Leave" },
  { icon: FileText, label: "Company Policies" },
  { icon: Clock, label: "Attendance Help" },
  { icon: DollarSign, label: "Payroll Questions" },
  { icon: HeartPulse, label: "Employee Benefits" },
  { icon: HelpCircle, label: "HR Support" },
];

const nowTime = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function AssistantPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "Hi Alex! I'm Genie, your AI HR assistant. Ask me anything — leaves, payroll, policies, or benefits.", time: nowTime() },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text?: string) => {
    const q = (text ?? input).trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q, time: nowTime() }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { role: "bot", text: fakeReply(q), time: nowTime() },
      ]);
    }, 1100);
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <Card className="flex-1 rounded-3xl border-border/60 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-border/60 bg-gradient-soft">
          <div className="h-11 w-11 rounded-2xl bg-gradient-brand grid place-items-center shadow-glow">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold">Genie Assistant</div>
            <div className="text-xs text-muted-foreground flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> Online · Always available
            </div>
          </div>
          <Badge variant="secondary" className="hidden sm:flex bg-primary/10 text-primary border-0"><Sparkles className="h-3 w-3 mr-1" /> GPT-4o</Badge>
        </div>

        {/* Messages */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((m, i) => <Bubble key={i} m={m} />)}
          {typing && (
            <div className="flex gap-2">
              <Avatar className="h-8 w-8"><AvatarFallback className="bg-gradient-brand text-primary-foreground"><Bot className="h-4 w-4" /></AvatarFallback></Avatar>
              <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
                <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.3s]" />
                <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.15s]" />
                <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce" />
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="px-4 sm:px-6 pb-3">
            <div className="text-xs text-muted-foreground mb-2 font-medium">Suggested prompts</div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button key={s.label} onClick={() => send(s.label)} className="flex items-center gap-2 rounded-full border border-border bg-background hover:bg-accent px-3 py-1.5 text-sm transition">
                  <s.icon className="h-3.5 w-3.5 text-primary" />
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Composer */}
        <div className="p-3 sm:p-4 border-t border-border/60 bg-background">
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2">
            <Button type="button" variant="ghost" size="icon" className="shrink-0" aria-label="Voice input">
              <Mic className="h-5 w-5" />
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Genie anything…"
              className="h-11 rounded-xl"
            />
            <Button type="submit" size="icon" className="h-11 w-11 shrink-0 bg-gradient-brand shadow-glow border-0" aria-label="Send">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}

function Bubble({ m }: { m: Msg }) {
  const isUser = m.role === "user";
  return (
    <div className={`flex gap-2 ${isUser ? "justify-end" : ""}`}>
      {!isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-gradient-brand text-primary-foreground"><Bot className="h-4 w-4" /></AvatarFallback>
        </Avatar>
      )}
      <div className="max-w-[75%]">
        <div className={`px-4 py-2.5 text-sm shadow-sm ${
          isUser
            ? "bg-gradient-brand text-primary-foreground rounded-2xl rounded-tr-sm"
            : "bg-muted rounded-2xl rounded-tl-sm"
        }`}>
          {m.text}
        </div>
        <div className={`mt-1 text-[10px] text-muted-foreground ${isUser ? "text-right" : ""}`}>{m.time}</div>
      </div>
      {isUser && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarImage src="https://i.pravatar.cc/64?img=12" />
          <AvatarFallback>AS</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

function fakeReply(q: string) {
  const l = q.toLowerCase();
  if (l.includes("leave")) return "You have 12 earned + 8 casual leaves remaining. Head to Leave Management to submit a request — I can also draft the email for you.";
  if (l.includes("policy") || l.includes("policies")) return "I can pull any policy for you. Try asking: 'WFH policy', 'travel reimbursement', or 'parental leave'.";
  if (l.includes("attendance")) return "You've clocked 96% attendance this month with 41.7 hours logged this week. All good!";
  if (l.includes("payroll") || l.includes("salary")) return "Your November payslip was released on Nov 30. Net credited: ₹1,24,500. Want me to email you a copy?";
  if (l.includes("benefit")) return "You're enrolled in Group Health (₹5L), Term Life (₹50L), and Gym Reimbursement (₹2k/mo). Anything you want to update?";
  return "Great question! I've noted this and can connect you with an HR expert if needed. Meanwhile, try one of the suggested prompts.";
}
