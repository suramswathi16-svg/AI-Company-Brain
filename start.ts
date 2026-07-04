import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Bookmark, BookmarkCheck, Clock, FileText } from "lucide-react";

export const Route = createFileRoute("/_app/policies")({
  head: () => ({ meta: [{ title: "Company Policies — HR Genie" }] }),
  component: PoliciesPage,
});

const categories = ["All", "Leave", "Attendance", "Payroll", "Benefits", "Conduct", "IT"];
const policies = [
  { title: "Leave Policy", cat: "Leave", desc: "Types of leave, eligibility, and how to apply.", updated: "Nov 2025" },
  { title: "Work From Home", cat: "Attendance", desc: "Guidelines for hybrid and remote work.", updated: "Oct 2025" },
  { title: "Payroll & Reimbursements", cat: "Payroll", desc: "Salary structure, cycles and claims.", updated: "Sep 2025" },
  { title: "Health Insurance", cat: "Benefits", desc: "Coverage, dependents and claims.", updated: "Aug 2025" },
  { title: "Code of Conduct", cat: "Conduct", desc: "Expected workplace behavior.", updated: "Jul 2025" },
  { title: "IT Acceptable Use", cat: "IT", desc: "Devices, data, and security policies.", updated: "Jul 2025" },
  { title: "Parental Leave", cat: "Leave", desc: "Maternity, paternity and adoption.", updated: "Jun 2025" },
  { title: "Travel & Expenses", cat: "Payroll", desc: "Business travel booking and claims.", updated: "May 2025" },
  { title: "Anti-Harassment", cat: "Conduct", desc: "POSH policy and reporting.", updated: "Apr 2025" },
];
const recent = policies.slice(0, 3);

function PoliciesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [saved, setSaved] = useState<string[]>(["Leave Policy"]);

  const filtered = policies.filter(
    (p) =>
      (cat === "All" || p.cat === cat) &&
      (p.title.toLowerCase().includes(q.toLowerCase()) || p.desc.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Company Policies</h1>
        <p className="text-sm text-muted-foreground mt-1">Search, browse and bookmark HR policies.</p>
      </header>

      <Card className="p-4 rounded-2xl border-border/60">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search policies…" className="pl-11 h-11 border-0 bg-muted/50" />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${cat === c ? "bg-gradient-brand text-primary-foreground shadow-glow" : "bg-muted hover:bg-accent"}`}>
              {c}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((p) => {
            const isSaved = saved.includes(p.title);
            return (
              <Card key={p.title} className="p-5 rounded-2xl border-border/60 hover:shadow-card hover:-translate-y-0.5 transition-all group">
                <div className="flex items-start justify-between gap-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-soft grid place-items-center text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <button
                    onClick={() => setSaved((s) => (isSaved ? s.filter((x) => x !== p.title) : [...s, p.title]))}
                    className="text-muted-foreground hover:text-primary transition"
                  >
                    {isSaved ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4" />}
                  </button>
                </div>
                <div className="mt-4">
                  <Badge variant="secondary" className="bg-accent border-0 text-xs">{p.cat}</Badge>
                  <h3 className="mt-2 font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Updated {p.updated}</span>
                  <Button size="sm" variant="ghost" className="text-primary h-7">Read →</Button>
                </div>
              </Card>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-2 py-16 text-center text-muted-foreground">
              <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
              No policies found.
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <Card className="p-5 rounded-2xl border-border/60">
            <h3 className="font-semibold flex items-center gap-2"><Clock className="h-4 w-4" /> Recently Viewed</h3>
            <div className="mt-3 space-y-2">
              {recent.map((r) => (
                <div key={r.title} className="text-sm rounded-lg p-2 hover:bg-accent cursor-pointer">
                  <div className="font-medium">{r.title}</div>
                  <div className="text-xs text-muted-foreground">{r.cat}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5 rounded-2xl border-border/60">
            <h3 className="font-semibold flex items-center gap-2"><BookmarkCheck className="h-4 w-4 text-primary" /> Bookmarked</h3>
            <div className="mt-3 space-y-2">
              {saved.length === 0 && <div className="text-xs text-muted-foreground">No bookmarks yet.</div>}
              {saved.map((s) => (
                <div key={s} className="text-sm rounded-lg p-2 hover:bg-accent cursor-pointer">{s}</div>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
