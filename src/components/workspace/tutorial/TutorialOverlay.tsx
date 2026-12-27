import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, HelpCircle, Lightbulb, PartyPopper, Sparkles, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PANEL_PRIMARY_BUTTON, PANEL_SECONDARY_BUTTON } from "@/components/workspace/WorkspacePage";
import { CHAPTERS } from "@/lib/workspaceTutorial";
import { cn } from "@/lib/utils";
import { CHAPTER_ICONS, ChapterDemo } from "@/components/workspace/tutorial/ChapterDemo";
import { SpotlightGuide } from "@/components/workspace/tutorial/SpotlightGuide";
import { useTutorial } from "@/components/workspace/tutorial/TutorialContext";

const PAGE_TIPS: Record<string, string> = {
  "/workspace/agenda":
    "Aqui você acompanha as reservas do agendamento online e as consultas registradas.",
  "/workspace/modelos": "Salve um plano como modelo e reaproveite com outros pacientes.",
  "/workspace/alimentos": "Consulte os alimentos e os macros que o editor de planos usa.",
};

/** Anel de progresso dos capítulos. */
export function ProgressRing({
  done,
  total,
  size = 44,
}: {
  done: number;
  total: number;
  size?: number;
}) {
  const still = useReducedMotion();
  return (
    <span className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} viewBox="0 0 44 44" className="-rotate-90" aria-hidden="true">
        <circle cx="22" cy="22" r="18" fill="none" strokeWidth="5" className="stroke-primary/15" />
        <motion.circle
          cx="22"
          cy="22"
          r="18"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          className="stroke-primary dark:stroke-emerald-300"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: done / total, opacity: done ? 1 : 0 }}
          transition={{ duration: still ? 0 : 0.9, ease: "easeOut" }}
        />
      </svg>
      <span className="absolute text-[11px] font-bold text-foreground">
        {done}/{total}
      </span>
    </span>
  );
}

function Confetti() {
  const still = useReducedMotion();
  if (still) return null;
  const colors = ["bg-primary", "bg-[#f2936f]", "bg-amber-400", "bg-emerald-300"];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-16">
      {Array.from({ length: 28 }, (_, index) => {
        const angle = (index / 28) * Math.PI * 2;
        const distance = 90 + (index % 4) * 28;
        return (
          <motion.span
            key={index}
            className={cn("absolute h-2 w-2 rounded-sm", colors[index % colors.length])}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance + 60,
              opacity: 0,
              rotate: 260,
            }}
            transition={{ duration: 1.3, ease: "easeOut", delay: 0.1 }}
          />
        );
      })}
    </div>
  );
}

function Welcome() {
  const tutorial = useTutorial();
  const still = useReducedMotion();
  if (!tutorial?.next) return null;
  const close = () => tutorial.update({ welcomed: true });

  return (
    <Dialog open={!tutorial.state.welcomed} onOpenChange={(open) => !open && close()}>
      <DialogContent className="max-h-[92vh] max-w-lg overflow-y-auto rounded-3xl">
        <motion.span
          aria-hidden="true"
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-lg"
          initial={{ scale: still ? 1 : 0, rotate: still ? 0 : -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 14 }}
        >
          <Sparkles size={28} />
        </motion.span>
        <DialogTitle className="text-center text-2xl font-extrabold">
          Boas-vindas ao Nutrit
        </DialogTitle>
        <DialogDescription className="text-center">
          Em cinco capítulos curtos você deixa o consultório pronto, usando as telas de verdade.
        </DialogDescription>
        <ol className="space-y-2">
          {CHAPTERS.map((chapter, index) => {
            const Icon = CHAPTER_ICONS[chapter.id];
            return (
              <motion.li
                key={chapter.id}
                className="flex items-center gap-3 rounded-2xl border border-border/80 p-3"
                initial={{ opacity: 0, x: still ? 0 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: still ? 0 : 0.25 + index * 0.09 }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e3f1e8] text-primary dark:bg-emerald-400/15 dark:text-emerald-200">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold">{chapter.title}</span>
                {tutorial.progress[chapter.id] && (
                  <Check size={16} className="ml-auto text-primary" aria-label="Concluído" />
                )}
              </motion.li>
            );
          })}
        </ol>
        <div className="flex flex-col gap-2 sm:flex-row-reverse">
          <button
            type="button"
            className={cn(PANEL_PRIMARY_BUTTON, "flex-1")}
            onClick={() => tutorial.start(tutorial.next!.id)}
          >
            Começar agora
          </button>
          <button type="button" className={cn(PANEL_SECONDARY_BUTTON, "flex-1")} onClick={close}>
            Explorar sozinho
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Celebration() {
  const tutorial = useTutorial();
  const still = useReducedMotion();
  const chapter = tutorial?.celebrating;
  if (!tutorial || !chapter) return null;
  const finished = CHAPTERS.every((c) => tutorial.progress[c.id]);
  const next = tutorial.next;

  return (
    <Dialog open onOpenChange={(open) => !open && tutorial.closeCelebration()}>
      <DialogContent className="max-w-md overflow-hidden rounded-3xl text-center">
        <Confetti />
        <motion.span
          aria-hidden="true"
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f2936f] text-white shadow-lg"
          initial={{ scale: still ? 1 : 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 12 }}
        >
          {finished ? <PartyPopper size={34} /> : <Check size={38} strokeWidth={3} />}
        </motion.span>
        <DialogTitle className="text-center text-2xl font-extrabold">
          {finished ? "Consultório pronto!" : chapter.badge}
        </DialogTitle>
        <DialogDescription className="text-center">
          {finished
            ? "Você completou os cinco capítulos. O botão de ajuda continua no canto para rever quando quiser."
            : next
              ? `Próximo capítulo: ${next.title.toLowerCase()}.`
              : "Os capítulos pulados continuam na ajuda."}
        </DialogDescription>
        <div className="flex flex-col gap-2 sm:flex-row-reverse">
          {next && (
            <button
              type="button"
              className={cn(PANEL_PRIMARY_BUTTON, "flex-1")}
              onClick={() => tutorial.start(next.id)}
            >
              Continuar
            </button>
          )}
          <button
            type="button"
            className={cn(PANEL_SECONDARY_BUTTON, "flex-1")}
            onClick={tutorial.closeCelebration}
          >
            {next ? "Depois" : "Fechar"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Botão flutuante: progresso, lista de capítulos e "rever". */
function Launcher() {
  const tutorial = useTutorial();
  const still = useReducedMotion();
  const [open, setOpen] = useState(false);
  if (!tutorial || tutorial.active) return null;

  const done = CHAPTERS.filter((c) => tutorial.progress[c.id]).length;
  const compact = tutorial.state.dismissed || done === CHAPTERS.length;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Ajuda e primeiros passos"
            className="max-h-[75vh] w-[min(92vw,22rem)] origin-bottom-right overflow-y-auto rounded-3xl border border-border bg-background p-4 shadow-2xl dark:border-white/15 dark:bg-[#20332b]"
            initial={{ opacity: 0, scale: still ? 1 : 0.85, y: still ? 0 : 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: still ? 1 : 0.9, y: still ? 0 : 12 }}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-bold">Primeiros passos</p>
              <button
                type="button"
                aria-label="Fechar ajuda"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-muted-foreground hover:bg-muted"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            {tutorial.next && (
              <div className="mt-3">
                <ChapterDemo chapter={tutorial.next.id} />
              </div>
            )}
            <ul className="mt-3 space-y-1">
              {CHAPTERS.map((chapter) => {
                const isDone = tutorial.progress[chapter.id];
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        tutorial.start(chapter.id);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl p-2 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                          isDone
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border",
                        )}
                      >
                        {isDone && <Check size={13} strokeWidth={3} aria-hidden="true" />}
                      </span>
                      <span className="flex-1 font-medium">{chapter.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {isDone ? "Rever" : "Começar"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {!compact && (
              <button
                type="button"
                onClick={() => {
                  tutorial.update({ dismissed: true });
                  setOpen(false);
                }}
                className="mt-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:underline"
              >
                Dispensar o tutorial
              </button>
            )}
          </motion.section>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-expanded={open}
        aria-label="Ajuda e primeiros passos"
        onClick={() => setOpen((value) => !value)}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/15 dark:bg-[#20332b]"
        whileHover={still ? undefined : { scale: 1.08 }}
        whileTap={still ? undefined : { scale: 0.95 }}
      >
        {compact ? (
          <HelpCircle size={24} className="text-primary" aria-hidden="true" />
        ) : (
          <ProgressRing done={done} total={CHAPTERS.length} />
        )}
      </motion.button>
    </div>
  );
}

function PageTip() {
  const tutorial = useTutorial();
  const { pathname } = useLocation();
  const still = useReducedMotion();
  const tip = PAGE_TIPS[pathname];
  if (!tutorial || tutorial.active || !tutorial.state.welcomed || tutorial.state.dismissed)
    return null;
  if (!tip || tutorial.state.tipsSeen.includes(pathname)) return null;

  return (
    <motion.aside
      className="fixed inset-x-3 top-16 z-30 mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 shadow-lg dark:border-amber-800 dark:bg-[#3a2f16] md:top-4"
      initial={{ opacity: 0, y: still ? 0 : -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: still ? 0 : 0.4 }}
    >
      <Lightbulb
        size={18}
        className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-300"
        aria-hidden="true"
      />
      <p className="flex-1 text-sm text-foreground">{tip}</p>
      <button
        type="button"
        onClick={() => tutorial.update({ tipsSeen: [...tutorial.state.tipsSeen, pathname] })}
        className="shrink-0 text-xs font-bold text-primary hover:underline dark:text-emerald-300"
      >
        Entendi
      </button>
    </motion.aside>
  );
}

export function TutorialOverlay() {
  return (
    <>
      <Welcome />
      <SpotlightGuide />
      <Celebration />
      <Launcher />
      <PageTip />
    </>
  );
}
