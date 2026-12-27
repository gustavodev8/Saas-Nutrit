import { useEffect, useState } from "react";
import {
  Apple,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Leaf,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sun,
  UsersRound,
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { Link, NavLink, Outlet } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useWorkspaceAuth } from "@/contexts/WorkspaceAuthContext";
import { WorkspacePaywall } from "@/components/workspace/WorkspacePaywall";
import { WorkspaceBrand } from "@/components/workspace/WorkspaceBrand";
import { TutorialProvider } from "@/components/workspace/tutorial/TutorialContext";
import { TutorialOverlay } from "@/components/workspace/tutorial/TutorialOverlay";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  initiateWorkspaceSubscription,
  isSubscriptionAccessible,
  trialDaysLeft,
} from "@/lib/workspaceSubscription";
import { workspaceSupabase } from "@/lib/workspaceSupabase";

const navCls = (isActive: boolean, collapsed: boolean) =>
  cn(
    "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    collapsed && "justify-center px-0",
    isActive
      ? cn(
          "bg-[#e3f1e8] text-primary dark:bg-emerald-400/15 dark:text-emerald-200",
          !collapsed && "after:ml-auto after:h-1.5 after:w-1.5 after:rounded-full after:bg-[#f2936f]",
        )
      : "text-muted-foreground hover:bg-muted hover:text-foreground dark:hover:bg-white/5",
  );

export default function WorkspaceShell() {
  const { membership, userEmail, logout, subscription } = useWorkspaceAuth();
  const { theme, toggle: toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    if (!membership?.workspaceId) return;
    let cancelled = false;
    workspaceSupabase
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("workspace_id", membership.workspaceId)
      .in("status", ["pending_payment", "paid"])
      .then(({ count }) => {
        if (!cancelled) setPendingCount(count ?? 0);
      });
    return () => { cancelled = true; };
  }, [membership?.workspaceId]);

  if (subscription && !isSubscriptionAccessible(subscription.status)) {
    return (
      <WorkspacePaywall
        status={subscription.status}
        trialEndsAt={subscription.trial_ends_at}
        onManage={async () => {
          try {
            const initPoint = await initiateWorkspaceSubscription(
              `${window.location.origin}/workspace/configuracoes?subscribed=1`,
            );
            window.location.href = initPoint;
          } catch {
            window.location.href = "/workspace/configuracoes?tab=plano";
          }
        }}
      />
    );
  }

  // Trial banner
  const trialBanner = (() => {
    if (subscription?.status !== "trialing") return null;
    const days = trialDaysLeft(subscription.trial_ends_at);
    const cls =
      days <= 3
        ? "bg-red-50 border-red-300 text-red-700 dark:bg-red-950/40 dark:border-red-800 dark:text-red-200"
        : days <= 7
          ? "bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200"
          : "bg-[#e3f1e8] border-emerald-200 text-emerald-900 dark:bg-emerald-400/10 dark:border-emerald-400/20 dark:text-emerald-200";
    return (
      <div className={cn("flex items-center justify-center gap-2 border-b px-4 py-2 text-xs", cls)}>
        <span>
          {days > 0 ? (
            <>
              Período gratuito:{" "}
              <strong>
                {days} {days === 1 ? "dia restante" : "dias restantes"}
              </strong>
              .
            </>
          ) : (
            "Período gratuito encerrado."
          )}
        </span>
        <Link
          to="/workspace/configuracoes?tab=plano"
          className="whitespace-nowrap font-semibold underline underline-offset-2"
        >
          Assinar agora →
        </Link>
      </div>
    );
  })();

  const initials = userEmail ? userEmail.slice(0, 2).toUpperCase() : "?";

  type NavItem = {
    to: string;
    end?: boolean;
    label: string;
    Icon: React.ElementType;
    badge?: number;
  };

  const navItems: NavItem[] = [
    { to: "/workspace", end: true, label: "Início", Icon: LayoutGrid },
    { to: "/workspace/patients", label: "Pacientes", Icon: UsersRound },
    {
      to: "/workspace/agenda",
      label: "Agenda",
      Icon: CalendarDays,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { to: "/workspace/modelos", label: "Modelos", Icon: BookOpen },
    { to: "/workspace/alimentos", label: "Alimentos", Icon: Apple },
    { to: "/workspace/configuracoes", label: "Configurações", Icon: Settings },
  ];

  return (
    <TutorialProvider workspaceId={membership?.workspaceId ?? null}>
    <div className="flex h-screen flex-col overflow-hidden bg-[#f6faf7] dark:bg-[#182620] md:flex-row">
      {/* ── Mobile header ── */}
      <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-background px-4 md:hidden">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Abrir menu"
              className="flex h-10 w-10 items-center justify-center rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="flex w-[min(85vw,20rem)] flex-col gap-0 overflow-y-auto p-0 md:hidden"
          >
            <div className="border-b px-5 py-5">
              <SheetTitle className="text-left">
                <WorkspaceBrand />
              </SheetTitle>
            </div>
            <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label="Navegação móvel">
              {navItems.map(({ to, end, label, Icon, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => navCls(isActive, false)}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                  {badge ? (
                    <Badge variant="destructive" className="ml-auto text-xs">
                      {badge}
                    </Badge>
                  ) : null}
                </NavLink>
              ))}
            </nav>
            <div className="space-y-1 border-t px-3 py-3">
              <p className="truncate px-2.5 py-2 text-xs text-muted-foreground">{userEmail}</p>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-10 w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {theme === "dark" ? (
                  <Sun size={17} aria-hidden="true" />
                ) : (
                  <Moon size={17} aria-hidden="true" />
                )}
                {theme === "dark" ? "Modo claro" : "Modo escuro"}
              </button>
              <button
                type="button"
                onClick={() => void logout()}
                className="flex min-h-10 w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <LogOut size={17} aria-hidden="true" />
                Sair
              </button>
            </div>
          </SheetContent>
        </Sheet>
        {/* Fix C: logo mobile clicável */}
        <Link to="/workspace" className="text-base font-extrabold tracking-tight text-primary dark:text-emerald-300">
          nutrit.
        </Link>
      </header>

      {/* ── Sidebar ── */}
      <TooltipProvider delayDuration={200}>
        <aside
          className={cn(
            "relative hidden flex-col border-r border-border/80 bg-background dark:border-white/10 dark:bg-[#1b2c24] motion-safe:transition-all motion-safe:duration-300 shrink-0 h-full overflow-y-auto overflow-x-hidden md:flex",
            collapsed ? "w-[60px]" : "w-[220px]",
          )}
        >
          {/* Logo */}
          <div
            className={cn(
              "flex items-center gap-2.5 border-b border-border/70 px-3 py-4",
              collapsed && "justify-center px-0",
            )}
          >
            <WorkspaceBrand compact={collapsed} />
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-1 px-2 py-3 flex-1" aria-label="Navegação">
            {!collapsed && (
              <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Workspace
              </p>
            )}
            {navItems.map(({ to, end, label, Icon, badge }) => {
              const link = (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  title={collapsed ? label : undefined}
                  className={({ isActive }) => navCls(isActive, collapsed)}
                >
                  <Icon size={17} className="shrink-0" aria-hidden="true" />
                  {!collapsed && <span>{label}</span>}
                  {!collapsed && badge ? (
                    <Badge variant="destructive" className="ml-auto text-xs">
                      {badge}
                    </Badge>
                  ) : null}
                </NavLink>
              );

              if (collapsed) {
                return (
                  <Tooltip key={to}>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right">
                      {label}
                      {badge ? ` (${badge})` : ""}
                    </TooltipContent>
                  </Tooltip>
                );
              }
              return link;
            })}
          </nav>

          {!collapsed && (
            <div className="mx-3 mb-3 hidden rounded-2xl border border-primary/15 bg-[#f0f8f3] p-3 dark:border-emerald-400/20 dark:bg-emerald-400/10 [@media(min-height:720px)]:block">
              <p className="flex items-center gap-1.5 text-xs font-bold text-primary dark:text-emerald-200">
                <Leaf size={14} aria-hidden="true" /> Cuidado que organiza
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Seus planos, pacientes e rotina em um só lugar.
              </p>
            </div>
          )}

          {/* User + logout */}
          <div
            className={cn(
              "border-t border-border/70 px-2 py-3 space-y-1",
              collapsed && "flex flex-col items-center",
            )}
          >
            {!collapsed && (
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e3f1e8] text-primary dark:bg-emerald-400/15 dark:text-emerald-200 text-xs font-bold">
                  {initials}
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-medium text-foreground">{userEmail}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {membership?.role === "owner" ? "Owner" : "Nutricionista"}
                  </p>
                </div>
              </div>
            )}
            {collapsed && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold"
                    title={userEmail ?? ""}
                  >
                    {initials}
                  </div>
                </TooltipTrigger>
                <TooltipContent side="right">{userEmail}</TooltipContent>
              </Tooltip>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === "dark" ? "Modo claro" : "Modo escuro"}
              className={cn(
                "flex min-h-10 w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                collapsed && "justify-center px-0",
              )}
            >
              {theme === "dark" ? (
                <Sun size={16} className="shrink-0" aria-hidden="true" />
              ) : (
                <Moon size={16} className="shrink-0" aria-hidden="true" />
              )}
              {!collapsed && <span>{theme === "dark" ? "Modo claro" : "Modo escuro"}</span>}
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              title={collapsed ? "Sair" : undefined}
              className={cn(
                "flex min-h-10 w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                collapsed && "justify-center px-0",
              )}
            >
              <LogOut size={16} className="shrink-0" aria-hidden="true" />
              {!collapsed && <span>Sair</span>}
            </button>
          </div>

          {/* Collapse toggle */}
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
            className="group absolute -right-5 top-[44px] z-10 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border/80 bg-background text-muted-foreground shadow-sm transition-colors group-hover:text-foreground group-focus-visible:outline-none group-focus-visible:ring-2 group-focus-visible:ring-ring">
              {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
            </span>
          </button>
        </aside>
      </TooltipProvider>

      {/* ── Main content ── */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden md:h-screen">
        {trialBanner}
        <Outlet />
      </div>
      <TutorialOverlay />
    </div>
    </TutorialProvider>
  );
}
