import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Primitivos visuais do painel (área clínica). Mantêm a mesma identidade da
 * tela de Pacientes: fundo verde-claro, títulos extrabold, cartões grandes
 * arredondados e modo escuro. Animações só rodam quando o usuário não pediu
 * redução de movimento (`motion-safe`).
 */

export const PANEL_CARD =
  "rounded-3xl border border-border/80 bg-background shadow-sm dark:border-white/15 dark:bg-[#20332b]";

export const PANEL_TILE =
  "rounded-2xl border border-border/80 bg-background p-4 shadow-sm dark:border-white/15 dark:bg-[#20332b]";

export const PANEL_INPUT = "h-11 rounded-xl";

export const PANEL_ROW_HOVER = "transition-colors hover:bg-muted/30 dark:hover:bg-white/5";

export const PANEL_PRIMARY_BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:active:scale-[0.98]";

export const PANEL_SECONDARY_BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/20 dark:bg-white/5 dark:hover:bg-white/10";

interface PanelPageProps {
  children: ReactNode;
  className?: string;
  /** Largura máxima do conteúdo. */
  width?: "wide" | "narrow";
}

/** Container padrão de página do painel. */
export function PanelPage({ children, className, width = "wide" }: PanelPageProps) {
  return (
    <main className="min-h-full bg-[#f6faf7] px-4 py-5 dark:bg-[#182620] sm:px-6 sm:py-7 lg:px-8">
      <div
        className={cn(
          "mx-auto space-y-5",
          width === "wide" ? "max-w-7xl" : "max-w-3xl",
          className,
        )}
      >
        {children}
      </div>
    </main>
  );
}

interface PanelHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
}

/** Cabeçalho de página: eyebrow, título extrabold, subtítulo e ações. */
export function PanelHeader({
  eyebrow = "Área clínica",
  title,
  subtitle,
  actions,
}: PanelHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-5 dark:border-white/15 motion-safe:animate-panel-rise">
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-wide text-primary dark:text-emerald-300">
          {eyebrow}
        </p>
        <h1 className="mt-1 text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {subtitle && <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

interface PanelStatProps {
  icon: ElementType;
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  /** Índice usado para escalonar a entrada (efeito cascata discreto). */
  index?: number;
}

/** Cartão de indicador numérico. */
export function PanelStat({ icon: Icon, label, value, hint, index = 0 }: PanelStatProps) {
  return (
    <div
      className={cn(PANEL_TILE, "motion-safe:animate-panel-rise")}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e3f1e8] text-primary dark:bg-emerald-400/15 dark:text-emerald-200">
          <Icon size={18} aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </div>
      <strong className="mt-3 block text-3xl font-extrabold leading-none text-foreground">
        {value}
      </strong>
      {hint && <p className="mt-2 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

interface PanelEmptyProps {
  icon: ElementType;
  title: string;
  description: string;
  action?: ReactNode;
}

/** Estado vazio com convite à ação. */
export function PanelEmpty({ icon: Icon, title, description, action }: PanelEmptyProps) {
  return (
    <div
      className={cn(
        PANEL_CARD,
        "flex flex-col items-center gap-4 px-6 py-14 text-center motion-safe:animate-panel-rise",
      )}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground dark:bg-white/10">
        <Icon size={24} aria-hidden="true" />
      </span>
      <div className="max-w-md">
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
