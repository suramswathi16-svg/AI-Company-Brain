import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, Megaphone, Plane, ClipboardCheck, FileText } from "lucide-react";

export const Route = createFileRoute("/_app/notifications")({
  head: () => ({ meta: [{ title: "Notifications — HR Genie" }] }),
  component: NotificationsPage,
});

type N = { id: number; icon: any; title: string; body: string; time: string; type: string; read: boolean };

const initial: N[] = [
  { id: 1, icon: Plane, title: "Leave request approved", body: "Your leave for Nov 12-13 was approved by Priya.", time: "5m ago", type: "leave", read: false },
  { id: 2, icon: Megaphone, title: "Company town hall Friday", body: "All-hands at 4 PM in the auditorium.", time: "1h ago", type: "announcement", read: false },
  { id: 3, icon: ClipboardCheck, title: "Attendance reminder", body: "Don't forget to check out yesterday.", time: "3h ago", type: "reminder", read: false },
  { id: 4, icon: FileText, title: "Payslip released", body: "Your November payslip is available.", time: "Yesterday", type: "payroll", read: true },
  { id: 5, icon: Megaphone, title: "New WFH policy", body: "Updated hybrid work policy is live.", time: "2 days ago", type: "announcement", read: true },
];

function NotificationsPage() {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState("all");
  const filtered = items.filter((n) => filter === "all" || (filter === "unread" ? !n.read : n.type === filter));

  const markAll = () => setItems((it) => it.map((i) => ({ ...i, read: true })));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2">
            <Bell className="h-6 w-6" /> Notifications
          </h1>
          <p className="text-sm text-muted-foreground mt-1">All your HR updates in one place.</p>
        </div>
        <Button variant="outline" size="sm" onClick={markAll}>
          <CheckCheck className="h-4 w-4 mr-1" /> Mark all read
        </Button>
      </header>

      <Card className="p-2 rounded-2xl border-border/60">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList className="w-full grid grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread</TabsTrigger>
            <TabsTrigger value="leave">Leave</TabsTrigger>
            <TabsTrigger value="announcement">Announcements</TabsTrigger>
          </TabsList>
          <TabsContent value={filter} className="mt-3 divide-y divide-border/60">
            {filtered.map((n) => (
              <button
                key={n.id}
                onClick={() => setItems((it) => it.map((i) => (i.id === n.id ? { ...i, read: true } : i)))}
                className={`w-full text-left flex items-start gap-3 p-4 hover:bg-accent transition rounded-xl ${!n.read ? "bg-primary/[0.03]" : ""}`}
              >
                <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-soft grid place-items-center text-primary">
                  <n.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">{n.title}</span>
                    {!n.read && <Badge variant="secondary" className="h-4 text-[10px] bg-primary text-primary-foreground border-0">NEW</Badge>}
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">{n.body}</div>
                  <div className="text-xs text-muted-foreground mt-1">{n.time}</div>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="py-12 text-center text-muted-foreground text-sm">You're all caught up 🎉</div>
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
