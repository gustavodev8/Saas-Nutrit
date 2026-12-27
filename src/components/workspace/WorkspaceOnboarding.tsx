import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { PANEL_CARD, PANEL_PRIMARY_BUTTON } from "@/components/workspace/WorkspacePage";
import { ChapterDemo } from "@/components/workspace/tutorial/ChapterDemo";
import { ProgressRing } from "@/components/workspace/tutorial/TutorialOverlay";
import { useTutorial } from "@/components/workspace/tutorial/TutorialContext";
import { CHAPTERS, doneChapters } from "@/lib/workspaceTutorial";
import { cn } from "@/lib/utils";

/** Cartão "Primeiros passos" no topo do Início. */
export function WorkspaceOnboarding() {
  const tutorial = useTutorial();
  const still = useReducedMotion();
  const next = tutorial?.next;
  if (!tutorial || !next || tutorial.state.dismissed) return null;

  const done = doneChapters(tutorial.progress).length;

  return (
    <motion.section
      aria-label="Primeiros passos"
      className={cn(PANEL_CARD, "relative grid gap-5 p-6 md:grid-cols-2 md:items-center")}
      initial={{ opacity: 0, y: still ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <button
        type="button"
        onClick={() => tutorial.update({ dismissed: true })}
        aria-label="Dispensar o tutorial"
        className="absolute right-3 top-3 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X size={16} aria-hidden="true" />
      </button>
      <div className="flex items-start gap-4">
        <ProgressRing done={done} total={CHAPTERS.length} size={64} />
        <div className="min-w-0">
          <p className="text-xs font-semibold text-primary dark:text-emerald-300">
            Seu próximo passo
          </p>
          <h2 className="text-lg font-bold text-foreground">{next.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{next.summary}</p>
          <button
            type="button"
            onClick={() => tutorial.start(next.id)}
            className={cn(PANEL_PRIMARY_BUTTON, "mt-3")}
          >
            Mostrar como <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ChapterDemo chapter={next.id} />
    </motion.section>
  );
}
