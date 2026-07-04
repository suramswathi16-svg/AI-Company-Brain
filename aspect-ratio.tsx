import { Bell, Moon, Sun, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useTheme } from "./theme-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "@tanstack/react-router";

export function TopBar({ title }: { title?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/60 bg-background/70 backdrop-blur px-3 sm:px-6">
      <SidebarTrigger className="shrink-0" />
      <div className="hidden md:block">
        {title && <h1 className="text-sm font-semibold text-muted-foreground">{title}</h1>}
      </div>
      <div className="relative ml-auto hidden sm:block w-64">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search anything..." className="pl-9 h-9 bg-muted/60 border-0" />
      </div>
      <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
        {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
      <Button variant="ghost" size="icon" asChild aria-label="Notifications">
        <Link to="/notifications" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive" />
        </Link>
      </Button>
      <Link to="/profile" className="shrink-0">
        <Avatar className="h-9 w-9 ring-2 ring-primary/20">
          <AvatarImage src="https://i.pravatar.cc/100?img=12" />
          <AvatarFallback>AS</AvatarFallback>
        </Avatar>
      </Link>
    </header>
  );
}
