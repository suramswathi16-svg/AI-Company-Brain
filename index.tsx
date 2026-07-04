import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Bot, CalendarDays, ClipboardCheck, TrendingUp, Sparkles, ArrowRight, Plane, FileText, Clock, MessageSquare,
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — HR Genie" }] }),
  component: Dashboard,
});

const attendanceData = [
  { d: "Mon", h: 8.2 }, { d: "Tue", h: 8.5 }, { d: "Wed", h: 7.8 },
  { d: "Thu", h: 9.0 }, { d: "Fri", h: 8.0 }, { d: "Sat", h: 4.2 }, { d: "Sun", h: 0 },
];
const leaveData = [
  { name: "Used", value: 8, color: "var(--color-chart-1)" },
  { name: "Remaining", value: 12, color: "var(--color-chart-2)" },
];
const holidays = [
  { d: "Dec 25", n: "Christmas", tag: "Public" },
  { d: "Jan 01", n: "New Year's Day", tag: "Public" },
  { d: "Jan 26", n: "Republic Day", tag: "National" },
  { d: "Mar 08", n: "Team Offsite", tag: "Company" },
];
const activities = [
  { icon: Plane, text: "Leave request Dec 22-26 submitted", time: "2h ago", color: "bg-primary/10 text-primary" },
  { icon: ClipboardCheck, text: "You checked in at 9:02 AM", time: "8h ago", color: "bg-success/15 text-success" },
  { icon: FileText, text: "Payslip for November released", time: "Yesterday", color: "bg-secondary/15 text-secondary" },
  { icon: MessageSquare, text: "Genie answered your policy question", time: "2 days ago", color: "bg-warning/20 text-warning" },
];

function Dashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome */}
      <Card className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-brand text-primary-foreground border-0 shadow-glow">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative grid sm:grid-cols-[1fr_auto] gap-4 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Good morning
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome back, Alex 👋</h1>
            <p className="mt-1 opacity-90 text-sm">You have 2 pending tasks and 1 upcoming leave.</p>
          </div>
          <Button asChild variant="secondary" size="lg" className="shrink-0">
            <Link to="/assistant"><Bot className="mr-2 h-4 w-4" /> Ask Genie</Link>
          </Button>
        </div>
      </Card>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard icon={CalendarDays} label="Leave Balance" value="12" sub="of 20 days" tone="primary" />
        <SummaryCard icon={ClipboardCheck} label="Attendance" value="96%" sub="This month" tone="success" />
        <SummaryCard icon={Clock} label="Hours this week" value="41.7" sub="+2.3 vs last" tone="secondary" />
        <SummaryCard icon={TrendingUp} label="Performance" value="A+" sub="Q4 review" tone="warning" />
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-6 rounded-2xl lg:col-span-2 border-border/60">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Weekly Attendance</h3>
              <p className="text-xs text-muted-foreground">Hours logged per day</p>
            </div>
            <Badge variant="secondary" className="bg-success/15 text-success border-0">On track</Badge>
          </div>
          <div className="h-56">
            <ResponsiveContainer>
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="c1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="h" stroke="var(--color-chart-1)" strokeWidth={3} fill="url(#c1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-6 rounded-2xl border-border/60">
          <h3 className="font-semibold">Leave Balance</h3>
          <p className="text-xs text-muted-foreground">This year</p>
          <div className="h-40 mt-2">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={leaveData} innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={4}>
                  {leaveData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around text-center">
            {leaveData.map(l => (
              <div key={l.name}>
                <div className="text-2xl font-bold" style={{ color: l.color }}>{l.value}</div>
                <div className="text-xs text-muted-foreground">{l.name}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* AI recs + activities */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-6 rounded-2xl border-border/60 lg:col-span-2">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {activities.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`h-9 w-9 shrink-0 rounded-xl grid place-items-center ${a.color}`}>
                  <a.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm">{a.text}</div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 rounded-2xl border-border/60 bg-gradient-soft">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-brand grid place-items-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <h3 className="font-semibold">AI Recommendations</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div className="rounded-xl bg-background/60 backdrop-blur p-3 border border-border/60">
              You haven't taken leave in 3 months — consider a break for wellbeing.
            </div>
            <div className="rounded-xl bg-background/60 backdrop-blur p-3 border border-border/60">
              Update your emergency contact — last change was 14 months ago.
            </div>
            <div className="rounded-xl bg-background/60 backdrop-blur p-3 border border-border/60">
              New WFH policy released. <Link to="/policies" className="text-primary font-medium">Read →</Link>
            </div>
          </div>
        </Card>
      </div>

      {/* Holidays + Quick actions */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-6 rounded-2xl border-border/60 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Upcoming Holidays</h3>
            <Button variant="ghost" size="sm" className="text-primary">View all <ArrowRight className="ml-1 h-3 w-3" /></Button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {holidays.map(h => (
              <div key={h.n} className="flex items-center gap-3 rounded-xl border border-border/60 p-3">
                <div className="h-11 w-11 rounded-xl bg-gradient-soft grid place-items-center text-primary font-bold text-sm">
                  {h.d.split(" ")[1]}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm truncate">{h.n}</div>
                  <div className="text-xs text-muted-foreground">{h.d} · {h.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 rounded-2xl border-border/60">
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            <QuickAction to="/leave" icon={Plane} label="Apply Leave" />
            <QuickAction to="/assistant" icon={Bot} label="Ask Genie" />
            <QuickAction to="/policies" icon={FileText} label="Policies" />
            <QuickAction to="/attendance" icon={ClipboardCheck} label="Attendance" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, sub, tone }: any) {
  const map: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/15 text-success",
    secondary: "bg-secondary/15 text-secondary",
    warning: "bg-warning/20 text-warning",
  };
  return (
    <Card className="p-5 rounded-2xl border-border/60 hover:shadow-card hover:-translate-y-0.5 transition-all">
      <div className="flex items-start justify-between">
        <div className={`h-10 w-10 rounded-xl grid place-items-center ${map[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4 text-3xl font-bold tracking-tight">{value}</div>
      <div className="mt-0.5 text-sm font-medium">{label}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
      {tone === "success" && <Progress value={96} className="mt-3 h-1.5" />}
    </Card>
  );
}

function QuickAction({ to, icon: Icon, label }: any) {
  return (
    <Link to={to} className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border/60 p-4 hover:bg-accent transition group">
      <div className="h-10 w-10 rounded-xl bg-gradient-brand grid place-items-center shadow-glow group-hover:scale-110 transition">
        <Icon className="h-4 w-4 text-primary-foreground" />
      </div>
      <div className="text-xs font-medium text-center">{label}</div>
    </Link>
  );
}
