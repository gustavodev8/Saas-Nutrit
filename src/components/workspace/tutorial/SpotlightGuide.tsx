import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Minus, X } from "lucide-react";
import { CHAPTERS, pickGuideStep, type GuideStep } from "@/lib/workspaceTutorial";
import { placeCard, type Box } from "@/lib/tutorialPlacement";
import { PANEL_PRIMARY_BUTTON } from "@/components/workspace/WorkspacePage";
import { cn } from "@/lib/utils";
import { useTutorial } from "@/components/workspace/tutorial/TutorialContext";

const CARD = { width: 320, height: 240 };
const PAD = 8;

function findTarget(target: string): HTMLElement | null {
  const matches = document.querySelectorAll<HTMLElement>(`[data-tour="${target}"]`);
  return Array.from(matches).find((el) => el.getClientRects().length > 0) ?? null;
}

/** Acompanha o elemento do passo atual, mesmo com rolagem ou troca de tela. */
function useGuideTarget(steps: GuideStep[] | undefined) {
  const [found, setFound] = useState<{ step: GuideStep; box: Box } | null>(null);

  useEffect(() => {
    if (!steps) {
      setFound(null);
      return;
    }
    let scrolledTo = "";
    const measure = () => {
      const step = pickGuideStep(steps, (target) => findTarget(target) !== null);
      const element = step ? findTarget(step.target) : null;
      if (!step || !element) {
        setFound(null);
        return;
      }
      if (scrolledTo !== step.target) {
        scrolledTo = step.target;
        const tall = element.getBoundingClientRect().height > window.innerHeight * 0.7;
        element.scrollIntoView?.({ block: tall ? "start" : "center", behavior: "smooth" });
      }
      const rect = element.getBoundingClientRect();
      const box = {
        top: rect.top - PAD,
        left: rect.left - PAD,
        width: rect.width + PAD * 2,
        height: rect.height + PAD * 2,
      };
      setFound((current) =>
        current?.step === step &&
        current.box.top === box.top &&
        current.box.left === box.left &&
        current.box.width === box.width &&
        current.box.height === box.height
          ? current
          : { step, box },
      );
    };
    measure();
    const timer = window.setInterval(measure, 250);
    window.addEventListener("scroll", measure, true);
    window.addEventListener("resize", measure);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", measure, true);
      window.removeEventListener("resize", measure);
    };
  }, [steps]);

  return found;
}

export function SpotlightGuide() {
  const tutorial = useTutorial();
  const still = useReducedMotion();
  const active = tutorial?.active ?? null;
  const found = useGuideTarget(active?.steps);
  const [minimized, setMinimized] = useState(false);
  const stepTarget = found?.step.target;
  // Um passo novo volta a abrir o balão.
  useEffect(() => setMinimized(false), [stepTarget, active?.id]);

  if (!tutorial || !active || tutorial.celebrating) return null;

  const spring = still ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 28 };
  const placement = found
    ? placeCard(found.box, { width: window.innerWidth, height: window.innerHeight }, CARD)
    : null;
  const compact = placement === "compact";
  const position =
    placement && placement !== "compact" && window.innerWidth >= 768 ? placement : null;
  const chapterNumber = CHAPTERS.findIndex((c) => c.id === active.id) + 1;
  const stepNumber = found ? active.steps.indexOf(found.step) + 1 : 0;

  return (
    <>
      {found && (
        // Não captura cliques: a pessoa usa a tela de verdade por baixo do destaque.
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed z-[60] rounded-2xl border-2 border-[#f2936f] shadow-[0_0_0_9999px_rgba(8,30,20,0.55)]"
          initial={{ opacity: 0, ...found.box }}
          animate={{ opacity: 1, ...found.box }}
          transition={spring}
        >
          {!still && (
            <motion.span
              className="absolute inset-0 rounded-2xl border-2 border-[#f2936f]"
              animate={{ opacity: [0.8, 0], scale: [1, 1.04] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
          )}
        </motion.div>
      )}
      {minimized ? (
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="fixed right-3 top-3 z-[70] rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Ver o guia
        </button>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={found?.step.target ?? "away"}
            role="status"
            className={cn(
              "fixed z-[70] rounded-3xl border border-border bg-background p-5 shadow-2xl dark:border-white/15 dark:bg-[#20332b]",
              position && "w-80",
              !position && compact && "inset-x-3 top-3 mx-auto max-w-xl rounded-2xl p-3",
              !position && !compact && "inset-x-3 bottom-3 md:inset-x-auto md:right-5 md:w-80",
            )}
            style={position ?? undefined}
            initial={{ opacity: 0, y: still ? 0 : 16, scale: still ? 1 : 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: still ? 0 : -8 }}
            transition={spring}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-semibold text-primary dark:text-emerald-300">
                Capítulo {chapterNumber} de {CHAPTERS.length}: {active.title}
              </p>
              <button
                type="button"
                onClick={() => setMinimized(true)}
                aria-label="Minimizar o guia"
                className="-mt-1 ml-auto rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={tutorial.stop}
                aria-label="Sair do guia"
                className="-mr-1 -mt-1 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
            <p className={cn("font-bold text-foreground", compact ? "mt-1 text-sm" : "mt-2")}>
              {found ? found.step.title : "Vamos até lá"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {found ? found.step.text : active.summary}
            </p>
            {!found && (
              <button
                type="button"
                onClick={tutorial.goToActive}
                className={cn(PANEL_PRIMARY_BUTTON, "mt-3 w-full")}
              >
                Levar-me lá <ArrowRight size={15} aria-hidden="true" />
              </button>
            )}
            <div
              className={cn("flex items-center justify-between gap-3", compact ? "mt-2" : "mt-4")}
            >
              <div className="flex gap-1.5" aria-hidden="true">
                {active.steps.length > 1 &&
                  active.steps.map((step, index) => (
                    <motion.span
                      key={step.target}
                      className={cn(
                        "h-1.5 rounded-full",
                        index < stepNumber ? "bg-primary dark:bg-emerald-300" : "bg-muted",
                      )}
                      animate={{ width: index === stepNumber - 1 ? 20 : 8 }}
                      transition={spring}
                    />
                  ))}
              </div>
              <button
                type="button"
                onClick={() => tutorial.skip(active.id)}
                className="text-xs font-semibold text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
              >
                Pular capítulo
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </>
  );
}
