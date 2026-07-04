import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "@/components/logo";
import { ArrowRight, Bot, Sparkles } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — HR Genie" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<"employee" | "admin">("employee");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Signed in as ${role === "admin" ? "HR / Admin" : "Employee"}`);
    navigate({ to: role === "admin" ? "/hr" : "/dashboard" });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left panel */}
      <div className="hidden lg:flex relative bg-gradient-brand text-primary-foreground p-12 flex-col justify-between overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <Logo size="md" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1.5 text-xs font-medium mb-6">
            <Sparkles className="h-3.5 w-3.5" /> AI-powered HR, reimagined
          </div>
          <h2 className="text-4xl font-extrabold leading-tight">
            Welcome back.<br />Your HR copilot is waiting.
          </h2>
          <p className="mt-4 opacity-90 max-w-md">
            Chat with Genie, manage leave, and get instant policy answers — all in one workspace.
          </p>
          <div className="mt-10 glass rounded-2xl p-5 max-w-md">
            <div className="flex gap-3">
              <div className="h-9 w-9 rounded-lg bg-white/20 grid place-items-center">
                <Bot className="h-5 w-5" />
              </div>
              <div className="text-sm">
                <div className="font-semibold">Genie</div>
                <div className="opacity-90">"You have 8 casual leaves left. Want me to book Dec 22–26?"</div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-xs opacity-70">© {new Date().getFullYear()} HR Genie</div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center p-6 sm:p-10 bg-background">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8"><Logo /></div>
          <h1 className="text-3xl font-bold tracking-tight">Sign in to HR Genie</h1>
          <p className="mt-2 text-sm text-muted-foreground">Choose your role and continue.</p>

          <Tabs value={role} onValueChange={(v) => setRole(v as "employee" | "admin")} className="mt-6">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="employee">Employee</TabsTrigger>
              <TabsTrigger value="admin">HR / Admin</TabsTrigger>
            </TabsList>

            <TabsContent value={role} className="mt-6">
              <Card className="p-6 rounded-2xl border-border/60">
                <form onSubmit={submit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@company.com" required defaultValue={role === "admin" ? "hr@company.com" : "alex@company.com"} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <a href="#" className="text-xs text-primary font-medium hover:underline">Forgot password?</a>
                    </div>
                    <Input id="password" type="password" placeholder="••••••••" defaultValue="password" required />
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="remember" defaultChecked />
                    <Label htmlFor="remember" className="text-sm font-normal">Remember me</Label>
                  </div>
                  <Button type="submit" className="w-full h-11 bg-gradient-brand shadow-glow border-0">
                    Sign in <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                    <div className="relative flex justify-center text-xs"><span className="bg-card px-2 text-muted-foreground">or continue with</span></div>
                  </div>
                  <Button type="button" variant="outline" className="w-full h-11" onClick={() => toast.info("Google sign-in demo")}>
                    <GoogleIcon /> Continue with Google
                  </Button>
                </form>
              </Card>
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-sm text-center text-muted-foreground">
            New to HR Genie? <Link to="/signup" className="text-primary font-semibold hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}
