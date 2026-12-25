import { useId, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

type AuthPanelVariant = "login" | "signup";

interface WorkspaceAuthLayoutProps {
  title: string;
  eyebrow: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  centered?: boolean;
  /** Quando informado, exibe as abas "Entrar" / "Criar conta" e a proposta de valor correspondente. */
  tab?: AuthPanelVariant;
}

const PANEL: Record<AuthPanelVariant | "default", { badge: string; title: string; text: string; benefits: string[] }> = {
  login: {
    badge: "Área clínica",
    title: "Seu consultório, organizado em um só lugar.",
    text: "Tudo o que você precisa para acompanhar cada paciente, do primeiro atendimento ao retorno.",
    benefits: [
      "Prontuário e evolução de cada paciente sempre à mão",
      "Agenda com consultas e retornos em dia",
      "Modelos de dieta prontos para adaptar",
    ],
  },
  signup: {
    badge: "30 dias grátis",
    title: "Comece grátis e cuide de mais pessoas.",
    text: "Monte seu workspace em poucos minutos e conheça o Nutrit com calma, no seu ritmo.",
    benefits: [
      "30 dias grátis para testar tudo",
      "Depois, R$79,90 por mês",
      "Pacientes, agenda e modelos de dieta em um só lugar",
    ],
  },
  default: {
    badge: "Área clínica",
    title: "Seu consultório, organizado em um só lugar.",
    text: "Tudo o que você precisa para acompanhar cada paciente, do primeiro atendimento ao retorno.",
    benefits: [
      "Prontuário e evolução de cada paciente sempre à mão",
      "Agenda com consultas e retornos em dia",
      "Modelos de dieta prontos para adaptar",
    ],
  },
};

const tabClass = (active: boolean) =>
  cn(
    "flex h-10 items-center justify-center rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    active
      ? "bg-background text-foreground shadow-sm dark:bg-[#2a4237]"
      : "text-muted-foreground hover:text-foreground dark:text-zinc-300",
  );

export function WorkspaceAuthLayout({ title, eyebrow, description, children, footer, centered = false, tab }: WorkspaceAuthLayoutProps) {
  const titleId = useId();
  const panel = PANEL[tab ?? "default"];

  return (
    <div className="grid min-h-[100dvh] bg-background text-foreground lg:grid-cols-2">
      <aside className="relative overflow-hidden bg-[#17503a] text-[#eef6f0] dark:bg-[#12261e] lg:order-2 lg:m-4 lg:rounded-[2rem]">
        <span aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <span aria-hidden="true" className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#f2936f]/15" />
        <div className="relative flex h-full flex-col px-5 py-6 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef6f0] text-[#17503a]">
                <Leaf size={20} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-xl font-extrabold tracking-tight">Nutrit<span className="text-[#f2936f]">.</span></p>
                <p className="text-xs opacity-75">Área clínica</p>
              </div>
            </div>
            <span className="whitespace-nowrap rounded-full bg-[#f2936f] px-3 py-1 text-xs font-semibold text-[#3a1d12]">{panel.badge}</span>
          </div>

          <div className="mt-5 lg:my-auto lg:py-10">
            <h2 className="max-w-md text-xl font-extrabold leading-snug sm:text-2xl lg:text-4xl lg:leading-tight">{panel.title}</h2>
            <p className="mt-4 hidden max-w-md text-base leading-relaxed opacity-80 lg:block">{panel.text}</p>
            <ul className="mt-8 hidden space-y-4 lg:block">
              {panel.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f2936f] text-[#3a1d12]">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-base leading-snug">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      <main className="flex flex-col justify-center bg-[#f6faf7] px-4 py-8 dark:bg-[#182620] sm:px-8 lg:order-1 lg:py-12">
        <div className="mx-auto w-full max-w-md">
          {tab && (
            <nav aria-label="Entrar ou criar conta" className="mb-8 grid max-w-72 grid-cols-2 gap-1 rounded-2xl bg-muted p-1 dark:bg-white/10">
              <Link to="/workspace/login" aria-current={tab === "login" ? "page" : undefined} className={tabClass(tab === "login")}>Entrar</Link>
              <Link to="/workspace/signup" aria-current={tab === "signup" ? "page" : undefined} className={tabClass(tab === "signup")}>Criar conta</Link>
            </nav>
          )}
          <section aria-labelledby={titleId}>
            <header className={cn("mb-7", centered && "text-center")}>
              <p className="mb-2 text-xs font-semibold tracking-wide text-primary dark:text-emerald-300">{eyebrow}</p>
              <h1 id={titleId} className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
              {description && <p className="mt-3 text-base leading-6 text-muted-foreground dark:text-zinc-300">{description}</p>}
            </header>
            {children}
          </section>
          {footer && <div className="mt-8 text-center text-sm text-muted-foreground dark:text-zinc-300">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
