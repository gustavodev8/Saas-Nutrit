import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * AccessibleModal — primitiva de diálogo para os modais que eram
 * `<div className="fixed inset-0 ...">` soltos pelo app.
 *
 * POR QUE EXISTE
 * O `Dialog` do shadcn (`src/components/ui/dialog.tsx`) e o `Sheet`
 * (`src/components/ui/sheet.tsx`) sao READ-ONLY por regra de projeto
 * (CLAUDE.md), e o Radix 1.1.14 define `role="dialog"` mas NAO emite
 * `aria-modal` (verificado no bundle: 0 ocorrencias). Esta primitiva
 * faz o mesmo que o Radix e ADICIONA `aria-modal="true"`, mantendo
 * `role="dialog"`, focus trap, ESC e retorno de foco.
 *
 * Visual: mantem os dois padroes ja usados no projeto —
 *  - `variant="sheet"`  -> bottom-sheet no mobile, centralizado no desktop
 *    (padrao dos modais de agendamento/admin).
 *  - `variant="center"` -> centralizado em todas as larguras.
 *  - `variant="panel"`  -> painel lateral pela direita (gerenciador de exames).
 */
type AccessibleModalVariant = "sheet" | "center" | "panel" | "lightbox";

const OVERLAY_CLASS =
  "fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0";

const VARIANT_CLASS: Record<AccessibleModalVariant, string> = {
  sheet:
    "fixed inset-x-0 bottom-0 z-50 flex w-full flex-col rounded-t-2xl border border-border bg-background shadow-2xl " +
    "md:inset-x-0 md:bottom-auto md:left-1/2 md:top-1/2 md:max-h-[90dvh] md:w-auto md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl",
  center:
    "fixed left-1/2 top-1/2 z-50 flex w-full max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 flex-col " +
    "rounded-2xl border border-border bg-background shadow-2xl",
  panel:
    "fixed inset-y-0 right-0 z-50 flex w-full max-w-[520px] flex-col border-l border-border bg-background shadow-2xl",
  // Lightbox: overlay preto e painel transparente — o conteudo (imagem) e
  // o unico elemento visivel.
  lightbox:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4",
};

interface AccessibleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Rotulo acessivel do dialogio (usado como `aria-label`). */
  title: string;
  children: React.ReactNode;
  variant?: AccessibleModalVariant;
  /** Classes extra no painel do dialogo (largura maxima, etc). */
  className?: string;
  /** Classes extra no overlay. */
  overlayClassName?: string;
  /** Esconde o botao de fechar do canto (quando o modal ja tem o seu). */
  hideCloseButton?: boolean;
  /** Permite fechar clicando no overlay (padrao: true). */
  closeOnOverlayClick?: boolean;
}

export function AccessibleModal({
  open,
  onOpenChange,
  title,
  children,
  variant = "sheet",
  className,
  overlayClassName,
  hideCloseButton = false,
  closeOnOverlayClick = true,
}: AccessibleModalProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          // No lightbox o proprio painel ja e o fundo preto; o overlay fica
          // invisivel para nao escurecer a imagem duas vezes.
          className={cn(
            OVERLAY_CLASS,
            variant === "lightbox" && "bg-transparent backdrop-blur-none",
            overlayClassName,
          )}
        />
        <DialogPrimitive.Content
          aria-modal="true"
          aria-label={title}
          // Impede o fechamento por clique fora quando `closeOnOverlayClick`
          // e false. O Radix dispara `onOpenChange(false)` no clique externo;
          // interceptar aqui mantem o modal aberto sem duplicar o overlay.
          onPointerDownOutside={(event) => {
            if (!closeOnOverlayClick) event.preventDefault();
          }}
          className={cn(
            VARIANT_CLASS[variant],
            "focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out",
            className,
          )}
        >
          {/*
            O Radix 1.1.14 avisa no console quando o Content nao tem um
            `DialogTitle` — e o aviso dispara mesmo com `aria-label`. O titulo
            abaixo e o unico ponto de acesso do nome acessivel; fica
            visualmente oculto para nao duplicar o cabecalho que cada modal
            ja renderiza.
          */}
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>
          {children}
          {!hideCloseButton ? (
            <DialogPrimitive.Close
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Fechar</span>
            </DialogPrimitive.Close>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
