import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/** A quiet heart rule between lines. Decorative only. */
export function Flourish({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-3 text-rose", className)}>
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-rose/70 sm:w-14" />
      <Heart className="h-3.5 w-3.5 fill-rose/35" strokeWidth={1.25} />
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-rose/70 sm:w-14" />
    </div>
  );
}
