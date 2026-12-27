import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  CalendarDays,
  Check,
  UserPlus,
  UserRound,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { ChapterId } from "@/lib/workspaceTutorial";

export const CHAPTER_ICONS: Record<ChapterId, LucideIcon> = {
  profile: UserRound,
  patient: UserPlus,
  consultation: CalendarDays,
  measurement: Activity,
  meal_plan: Utensils,
};

const LINES = ["w-4/5", "w-3/5", "w-2/3"];

/** Demonstração em miniatura: os campos se preenchem e o registro é salvo, em laço. */
export function ChapterDemo({ chapter }: { chapter: ChapterId }) {
  const still = useReducedMotion();
  const Icon = CHAPTER_ICONS[chapter];
  const loop = { duration: 3.2, repeat: Infinity, repeatDelay: 0.6 };

  return (
    <div
      key={chapter}
      aria-hidden="true"
      className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-[#e3f1e8] to-[#fdf0ea] p-4 dark:from-emerald-400/10 dark:to-orange-300/10"
    >
      <motion.span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md"
        animate={still ? undefined : { y: [0, -5, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Icon size={22} />
      </motion.span>
      <div className="flex-1 space-y-2">
        {LINES.map((width, index) => (
          <div
            key={width}
            className={`h-2.5 overflow-hidden rounded-full bg-white/80 dark:bg-white/10 ${width}`}
          >
            <motion.div
              className="h-full origin-left rounded-full bg-primary/50 dark:bg-emerald-300/50"
              initial={{ scaleX: still ? 1 : 0 }}
              animate={still ? { scaleX: 1 } : { scaleX: [0, 1, 1] }}
              transition={
                still ? { duration: 0 } : { ...loop, delay: index * 0.35, times: [0, 0.35, 1] }
              }
            />
          </div>
        ))}
      </div>
      <motion.span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f2936f] text-white shadow"
        initial={{ scale: still ? 1 : 0 }}
        animate={still ? { scale: 1 } : { scale: [0, 0, 1.2, 1, 1] }}
        transition={still ? { duration: 0 } : { ...loop, times: [0, 0.5, 0.6, 0.7, 1] }}
      >
        <Check size={18} strokeWidth={3} />
      </motion.span>
    </div>
  );
}
