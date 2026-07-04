import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Users2, Clock, Check, X, TrendingUp, Search, Bell, MessageSquare } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from "recharts";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/hr")({
  head: () => ({ meta: [{ title: "HR Dashboard — HR Genie" }] }),
  component: HRDashboard,
});

const deptData = [
  { d: "Design", c: 24 }, { d: "Eng", c: 82 }, { d: "Product", c: 18 },
  { d: "Sales", c: 46 }, { d: "Ops", c: 21 }, { d: "HR", c: 9 },
];
const trend = [
  { m: "Jul", r: 22 }, { m: "Aug", r: 34 }, { m: "Sep", r: 28 },
  { m: "Oct", r: 41 }, { m: "Nov", r: 37 }, { m: "Dec", r: 45 },
];
const requests = [
  { id: 1, name: "Alex Stone", dept: "Design", type: "Casual", days: 5, dates: "Dec 22 – Dec 26", reason: "Family holiday", status: "pending", img: 12 },
  { id: 2, name: "Rohan Verma", dept: "Engineering", type: "Sick", days: 2, dates: "Dec 18 – Dec 19", reason: "Fever", status: "pending", img: 33 },
  { id: 3, name: "Meera Iyer", dept: "Product", type: "Earned", days: 4, dates: "Jan 2 – Jan 5", reason: "Wedding", status: "pending", img: 47 },
  { id: 4, name: "Kabir Shah", dept: "Sales", type: "WFH", days: 1, dates: "Dec 20", reason: "Movers", status: "pending", img: 15 },
];
const employees = [
  { name: "Alex Stone", dept: "Design", role: "Sr. Designer", status: "Active", img: 12 },
  { name: "Rohan Verma", dept: "Engineering", role: "Staff Engineer", status: "Active", img: 33 },
  { name: "Meera Iyer", dept: "Product", role: "PM", status: "On Leave", img: 47 },
  { name: "Kabir Shah", dept: "Sales", role: "AE", status: "Active", img: 15 },
  { name: "Priya Nair", dept: "HR", role: "Head of People", status: "Active", img: 48 },
];
const activity = [
  { t: "Priya approved Rohan's sick leave", time: "2m ago" },
  { t: "New joiner: Nikhil (Engineering)", time: "1h ago" },
  { t: "Payroll cycle closed for November", time: "Yesterday" },
];

function HRDashboard() {
  const [items, setItems] = useState(requests);
  const [comments, setComments] = useState<Record<number, string>>({});
  const [q, setQ] = useState("");

  const act = (id: number, status: "approved" | "rejected") => {
    setItems((it) => it.map((r) => (r.id === id ? { ...r, status } : r)));
    toast.success(`Request ${status}`);
  };

  const filtered = employees.filter((e) => (e.name + e.dept + e.role).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">HR Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage requests, people and analytics.</p>
        </div>
        <Button variant="outline"><Bell className="h-4 w-4 mr-1" /> Notify Team</Button>
      </header>

      {/* Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Overview icon={Users2} label="Total Employees" value="200" delta="+12" tone="primary" />
        <Overview icon={Clock} label="Pending Requests" value="4" delta="new" tone="warning" />
        <Overview icon={Check} label="Approved (M)" value="37" delta="+8" tone="success" />
        <Overview icon={X} label="Rejected (M)" value="5" delta="-2" tone="destructive" />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-6 rounded-2xl border-border/60">
          <h3 className="font-semibold mb-4">Headcount by Department</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="d" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Bar dataKey="c" fill="var(--color-chart-2)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-6 rounded-2xl border-border/60">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Leave Requests Trend</h3>
            <Badge variant="secondary" className="bg-success/15 text-success border-0"><TrendingUp className="h-3 w-3 mr-1" /> +21%</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="m" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="r" stroke="var(--color-chart-1)" strokeWidth={3} dot={{ r: 5, fill: "var(--color-chart-1)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Leave Approvals */}
      <Card className="rounded-2xl border-border/60 overflow-hidden">
        <div className="p-6 border-b border-border/60 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold">Pending Leave Approvals</h3>
            <p className="text-xs text-muted-foreground">Review and take action.</p>
          </div>
          <Badge variant="secondary" className="bg-warning/20 text-warning border-0">{items.filter(i => i.status === "pending").length} pending</Badge>
        </div>
        <div className="divide-y divide-border/60">
          {items.map((r) => (
            <div key={r.id} className="p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10 shrink-0"><AvatarImage src={`https://i.pravatar.cc/64?img=${r.img}`} /><AvatarFallback>{r.name[0]}</AvatarFallback></Avatar>
                <div className="flex-1 min-w-0 grid sm:grid-cols-[1fr_auto] gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-sm">{r.name}</span>
                      <span className="text-xs text-muted-foreground">· {r.dept}</span>
                      <Badge variant="secondary" className="bg-accent border-0 text-[10px] h-5">{r.type} · {r.days}d</Badge>
                      <StatusBadge status={r.status} />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{r.dates} · {r.reason}</div>
                  </div>
                  {r.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => act(r.id, "approved")} className="bg-success text-success-foreground hover:opacity-90"><Check className="h-4 w-4 mr-1" /> Approve</Button>
                      <Button size="sm" variant="outline" onClick={() => act(r.id, "rejected")} className="text-destructive border-destructive/40 hover:bg-destructive/10"><X className="h-4 w-4 mr-1" /> Reject</Button>
                    </div>
                  )}
                </div>
              </div>
              {r.status === "pending" && (
                <div className="mt-3 ml-13 pl-13 sm:pl-13">
                  <div className="flex gap-2">
                    <Textarea
                      rows={1}
                      placeholder="Add a comment (optional)…"
                      value={comments[r.id] ?? ""}
                      onChange={(e) => setComments((c) => ({ ...c, [r.id]: e.target.value }))}
                      className="min-h-9 flex-1 text-sm"
                    />
                    <Button variant="ghost" size="icon"><MessageSquare className="h-4 w-4" /></Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Employees + Activity */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="rounded-2xl border-border/60 lg:col-span-2 overflow-hidden">
          <div className="p-6 border-b border-border/60 flex items-center justify-between gap-4">
            <h3 className="font-semibold">Employees</h3>
            <div className="relative w-48">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="pl-9 h-9" />
            </div>
          </div>
          <div className="divide-y divide-border/60">
            {filtered.map((e) => (
              <div key={e.name} className="flex items-center gap-3 p-4">
                <Avatar className="h-9 w-9"><AvatarImage src={`https://i.pravatar.cc/64?img=${e.img}`} /><AvatarFallback>{e.name[0]}</AvatarFallback></Avatar>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{e.name}</div>
                  <div className="text-xs text-muted-foreground">{e.role} · {e.dept}</div>
                </div>
                <Badge variant="secondary" className={`${e.status === "Active" ? "bg-success/15 text-success" : "bg-warning/20 text-warning"} border-0`}>{e.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 rounded-2xl border-border/60">
          <h3 className="font-semibold">Recent Activity</h3>
          <div className="mt-4 space-y-4">
            {activity.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-gradient-brand shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm">{a.t}</div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Overview({ icon: Icon, label, value, delta, tone }: any) {
  const map: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/15 text-success",
    warning: "bg-warning/20 text-warning",
    destructive: "bg-destructive/15 text-destructive",
  };
  return (
    <Card className="p-5 rounded-2xl border-border/60">
      <div className={`h-10 w-10 rounded-xl grid place-items-center ${map[tone]}`}><Icon className="h-5 w-5" /></div>
      <div className="mt-4 text-3xl font-bold">{value}</div>
      <div className="flex items-center justify-between mt-1">
        <div className="text-sm font-medium">{label}</div>
        <span className="text-xs text-muted-foreground">{delta}</span>
      </div>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    approved: "bg-success/15 text-success",
    pending: "bg-warning/20 text-warning",
    rejected: "bg-destructive/15 text-destructive",
  };
  return <Badge variant="secondary" className={`${map[status]} border-0 capitalize text-[10px] h-5`}>{status}</Badge>;
}
