import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Clock, LogIn, LogOut, MapPin } from "lucide-react";

export const Route = createFileRoute("/_app/attendance")({
  head: () => ({ meta: [{ title: "Attendance — HR Genie" }] }),
  component: AttendancePage,
});

const monthly = [
  { w: "W1", h: 42 }, { w: "W2", h: 40 }, { w: "W3", h: 44 }, { w: "W4", h: 41 },
];
const log = [
  { d: "Today", in: "09:02", out: "—", h: "6.2", loc: "Office", status: "present" },
  { d: "Fri, Dec 6", in: "09:14", out: "18:20", h: "9.1", loc: "Remote", status: "present" },
  { d: "Thu, Dec 5", in: "08:58", out: "18:05", h: "9.1", loc: "Office", status: "present" },
  { d: "Wed, Dec 4", in: "09:30", out: "18:00", h: "8.5", loc: "Office", status: "late" },
  { d: "Tue, Dec 3", in: "—", out: "—", h: "0", loc: "—", status: "leave" },
  { d: "Mon, Dec 2", in: "09:05", out: "18:12", h: "9.1", loc: "Office", status: "present" },
];

function AttendancePage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Attendance</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your check-ins and monthly hours.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="This month" value="96%" progress={96} />
        <StatCard label="Hours logged" value="167h" sub="of 176h" />
        <StatCard label="Late arrivals" value="1" sub="This month" />
        <StatCard label="Leaves taken" value="1" sub="This month" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-6 rounded-2xl border-border/60 lg:col-span-2">
          <h3 className="font-semibold mb-4">Monthly Hours</h3>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="w" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Bar dataKey="h" fill="var(--color-chart-1)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-6 rounded-2xl border-border/60 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold">Today</h3>
            <div className="mt-3 text-4xl font-extrabold text-gradient-brand">09:02</div>
            <div className="text-xs text-muted-foreground">Checked in · Office</div>
          </div>
          <button className="mt-6 rounded-xl bg-gradient-brand text-primary-foreground py-3 font-semibold shadow-glow hover:opacity-90 transition">
            Check Out
          </button>
        </Card>
      </div>

      <Card className="rounded-2xl border-border/60 overflow-hidden">
        <div className="p-6 border-b border-border/60">
          <h3 className="font-semibold">Attendance Log</h3>
        </div>
        <div className="divide-y divide-border/60">
          {log.map((l, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-6 gap-2 md:gap-4 items-center p-4 text-sm">
              <div className="font-medium col-span-2 md:col-span-1">{l.d}</div>
              <div className="flex items-center gap-2"><LogIn className="h-3.5 w-3.5 text-success" /> {l.in}</div>
              <div className="flex items-center gap-2"><LogOut className="h-3.5 w-3.5 text-destructive" /> {l.out}</div>
              <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-muted-foreground" /> {l.h}h</div>
              <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {l.loc}</div>
              <div><StatusBadge status={l.status} /></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function StatCard({ label, value, sub, progress }: { label: string; value: string; sub?: string; progress?: number }) {
  return (
    <Card className="p-5 rounded-2xl border-border/60">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
      {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
      {progress !== undefined && <Progress value={progress} className="mt-3 h-1.5" />}
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    present: "bg-success/15 text-success",
    late: "bg-warning/20 text-warning",
    leave: "bg-muted text-muted-foreground",
  };
  return <Badge variant="secondary" className={`${map[status]} border-0 capitalize`}>{status}</Badge>;
}
