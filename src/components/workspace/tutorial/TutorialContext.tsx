import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  CHAPTERS,
  chapterRoute,
  doneChapters,
  fetchTutorialProgress,
  loadTutorialState,
  nextChapter,
  saveTutorialState,
  type Chapter,
  type ChapterId,
  type TutorialProgress,
  type TutorialState,
} from "@/lib/workspaceTutorial";

/** De quanto em quanto tempo conferimos se a pessoa salvou algo durante o guia. */
const POLL_MS = 2500;

export interface TutorialApi {
  progress: TutorialProgress;
  state: TutorialState;
  next: Chapter | null;
  active: Chapter | null;
  celebrating: Chapter | null;
  start: (id: ChapterId) => void;
  stop: () => void;
  skip: (id: ChapterId) => void;
  goToActive: () => void;
  closeCelebration: () => void;
  update: (patch: Partial<TutorialState>) => void;
}

const TutorialContext = createContext<TutorialApi | null>(null);

/** `null` fora do provider (testes de tela isolada) ou enquanto o progresso carrega. */
export function useTutorial(): TutorialApi | null {
  return useContext(TutorialContext);
}

const byId = (id: ChapterId | null) => CHAPTERS.find((chapter) => chapter.id === id) ?? null;

export function TutorialProvider({
  workspaceId,
  children,
}: {
  workspaceId: string | null;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [progress, setProgress] = useState<TutorialProgress | null>(null);
  const [state, setState] = useState<TutorialState | null>(null);
  const [activeId, setActiveId] = useState<ChapterId | null>(null);
  const [celebratingId, setCelebratingId] = useState<ChapterId | null>(null);
  const loadedFor = useRef<string | null>(null);

  const update = useCallback(
    (patch: Partial<TutorialState>) => {
      setState((current) => {
        if (!current || !workspaceId) return current;
        const merged = { ...current, ...patch };
        saveTutorialState(workspaceId, merged);
        return merged;
      });
    },
    [workspaceId],
  );

  const refresh = useCallback(async () => {
    if (!workspaceId) return;
    try {
      const fresh = await fetchTutorialProgress(workspaceId);
      setProgress(fresh);
      if (loadedFor.current !== workspaceId) {
        loadedFor.current = workspaceId;
        // Primeira vez neste navegador: o que a conta já tem não é comemorado.
        const stored = loadTutorialState(workspaceId) ?? {
          welcomed: nextChapter(fresh, []) === null,
          dismissed: false,
          skipped: [],
          celebrated: doneChapters(fresh),
          tipsSeen: [],
        };
        saveTutorialState(workspaceId, stored);
        setState(stored);
      }
    } catch {
      // Sem progresso confiável o tutorial fica escondido; o painel segue normal.
    }
  }, [workspaceId]);

  useEffect(() => {
    void refresh();
  }, [refresh, location.pathname, location.search]);

  useEffect(() => {
    if (!activeId) return;
    const timer = window.setInterval(() => void refresh(), POLL_MS);
    return () => window.clearInterval(timer);
  }, [activeId, refresh]);

  useEffect(() => {
    if (!progress || !state) return;
    const fresh = doneChapters(progress).filter((id) => !state.celebrated.includes(id));
    if (fresh.length === 0) return;
    setCelebratingId(fresh[fresh.length - 1]);
    setActiveId((current) => (current && fresh.includes(current) ? null : current));
    update({ celebrated: [...state.celebrated, ...fresh] });
  }, [progress, state, update]);

  const api = useMemo<TutorialApi | null>(() => {
    if (!progress || !state) return null;
    const active = byId(activeId);
    const start = (id: ChapterId) => {
      // Capítulos da ficha precisam de um paciente: começamos por ele.
      const needsPatient = !["profile", "patient"].includes(id) && !progress.patientId;
      const chapter = byId(needsPatient ? "patient" : id);
      if (!chapter) return;
      setCelebratingId(null);
      setActiveId(chapter.id);
      update({ welcomed: true, skipped: state.skipped.filter((item) => item !== chapter.id) });
      navigate(chapterRoute(chapter, progress));
    };
    return {
      progress,
      state,
      active,
      celebrating: byId(celebratingId),
      next: nextChapter(progress, state.skipped),
      start,
      stop: () => setActiveId(null),
      skip: (id) => {
        setActiveId(null);
        update({ skipped: [...state.skipped.filter((item) => item !== id), id] });
      },
      goToActive: () => {
        if (active) navigate(chapterRoute(active, progress));
      },
      closeCelebration: () => setCelebratingId(null),
      update,
    };
  }, [progress, state, activeId, celebratingId, navigate, update]);

  return <TutorialContext.Provider value={api}>{children}</TutorialContext.Provider>;
}
