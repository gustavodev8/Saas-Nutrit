import { useEffect } from "react";

const MESSAGE = "Há alterações não salvas. Deseja sair mesmo assim?";

/** Pede confirmação antes de sair da tela (link, voltar, recarregar ou fechar) com alterações pendentes. */
export function useUnsavedChangesGuard(dirty: boolean): void {
  useEffect(() => {
    if (!dirty) return;
    const currentHref = window.location.href;

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target === "_blank" || link.href === window.location.href) return;
      if (window.confirm(MESSAGE)) return;
      event.preventDefault();
      event.stopPropagation();
    };
    const onPopState = () => {
      // Trocar de aba só muda a query string: o formulário continua montado.
      if (window.location.pathname === new URL(currentHref).pathname) return;
      if (!window.confirm(MESSAGE)) window.history.forward();
    };

    window.addEventListener("beforeunload", onBeforeUnload);
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [dirty]);
}
