import { Sprout } from "lucide-react";
import { cn } from "@/lib/utils";

/** Logo da área clínica. `compact` mostra só o símbolo (menu recolhido). */
export function WorkspaceBrand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", compact && "justify-center")}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
        <Sprout size={19} aria-hidden="true" />
      </span>
      {!compact && (
        <span className="block leading-tight">
          <span className="block text-xl font-extrabold tracking-tight text-foreground">
            nutrit<span className="text-[#f2936f]">.</span>
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Área clínica
          </span>
        </span>
      )}
    </span>
  );
}
