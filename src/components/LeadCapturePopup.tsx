import { useEffect, useState } from "react";
import { X, Leaf, Gift, Loader2, CheckCircle2 } from "lucide-react";
import { AccessibleModal } from "@/components/AccessibleModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requestFreeEbook } from "@/lib/requestFreeEbook";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "nutrivida_lead_popup";

const LeadCapturePopup = () => {
  const [visible, setVisible]   = useState(false);
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [done, setDone]         = useState(false);
  const [error, setError]       = useState("");
  const [consent, setConsent]   = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "dismissed");
    setVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !consent) return;
    setLoading(true);
    setError("");

    try {
      await requestFreeEbook(name, email);
      localStorage.setItem(STORAGE_KEY, "submitted");
      setDone(true);
      setTimeout(() => setVisible(false), 2500);
    } catch (err) {
      setError(err instanceof Error && err.message === "registration_unavailable" ? "Cadastro temporariamente indisponível. Nenhum e-book foi enviado." : err instanceof Error && err.message === "delivery_rejected" ? "O envio foi recusado. Você pode tentar novamente." : err instanceof Error && err.message === "rate_limited" ? "Muitas tentativas. Aguarde e tente novamente mais tarde." : "Não foi possível confirmar o envio. Confira seu e-mail e entre em contato para verificar a solicitação.");
    } finally {
      setLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <AccessibleModal
      open
      onOpenChange={(next) => {
        if (!next) dismiss();
      }}
      title="Cadastre-se para receber o material"
      variant="center"
      className="max-w-sm"
      hideCloseButton
    >
      {/* Modal */}
      <div
        className={cn(
          "w-full max-w-sm mx-4",
          "bg-card border border-border rounded-3xl shadow-2xl overflow-hidden",
          "animate-in fade-in zoom-in-95 duration-300"
        )}
      >
        {/* Top accent bar */}
        <div className="h-1 bg-primary w-full" />

        {/* Close button */}
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Fechar"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-7 pt-7 pb-8">
          {done ? (
            /* Success state */
            <div className="flex flex-col items-center text-center gap-3 py-4">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7 text-green-600" />
              </div>
              <p className="font-semibold text-foreground text-lg">Cadastrado com sucesso!</p>
              <p className="text-sm text-muted-foreground">Confira o e-book no seu e-mail e na pasta de spam.</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-3">
                  <Gift className="h-6 w-6 text-primary" />
                </div>
                <h2 id="lead-popup-title" className="font-display text-xl font-bold text-foreground leading-tight">
                  Receba o e-book gratuito
                </h2>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  Cadastre-se para receber o e-book Natal e Festas Low Carb.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="relative">
                  <Leaf className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="pl-9 h-11 rounded-xl"
                    required
                    autoFocus
                    disabled={loading}
                  />
                </div>
                <Input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail"
                  className="h-11 rounded-xl"
                  required
                  disabled={loading}
                />

                <label className="flex items-start gap-2 text-xs text-muted-foreground">
                  <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required disabled={loading} className="mt-0.5" />
                  <span>Autorizo o uso dos meus dados para cadastro e envio do material, conforme a <a href="/privacidade" target="_blank" rel="noopener noreferrer" className="underline">Política de Privacidade</a>.</span>
                </label>

                {error && (
                  <p role="alert" className="text-xs text-destructive">{error}</p>
                )}

                <Button
                  type="submit"
                  disabled={loading || !name.trim() || !email.trim() || !consent}
                  className="w-full h-11 rounded-xl font-semibold mt-1"
                >
                  {loading
                    ? <><Loader2 className="h-4 w-4 animate-spin" /> Cadastrando…</>
                    : "Quero receber o e-book"}
                </Button>
              </form>

              <button
                type="button"
                onClick={dismiss}
                className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors mt-4"
              >
                Não, obrigado
              </button>
            </>
          )}
        </div>
      </div>
    </AccessibleModal>
  );
};

export default LeadCapturePopup;
