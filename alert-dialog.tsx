import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-9 w-9";
  const text = size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <div className={`${dims} rounded-xl bg-gradient-brand grid place-items-center shadow-glow group-hover:scale-105 transition-transform`}>
        <Sparkles className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
      </div>
      <span className={`${text} font-extrabold tracking-tight`}>
        HR <span className="text-gradient-brand">Genie</span>
      </span>
    </Link>
  );
}
