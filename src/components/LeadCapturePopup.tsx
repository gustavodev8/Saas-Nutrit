import { useEffect, useState } from "react";
import { X, Loader2, CheckCircle2, ChevronRight } from "lucide-react";
import { AccessibleModal } from "@/components/AccessibleModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requestFreeEbook } from "@/lib/requestFreeEbook";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "nutrivida_lead_popup";

const popupBenefits = [
  "20+ receitas para Natal e Réveillon",
  "Cardápios prontos e fáceis de preparar",
  "Estratégias para não sabotar seus resultados",
];

const LeadCapturePopup = () => {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "submitted") return;
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setVisible(false);
  };

  const phoneDigits = phone.replace(/\D/g, "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || phoneDigits.length < 10 || !consent) return;
    setLoading(true);
    setError("");

    try {
      await requestFreeEbook(name, email, phoneDigits);
      localStorage.setItem(STORAGE_KEY, "submitted");
      setDone(true);
      setTimeout(() => setVisible(false), 2500);
    } catch (err) {
      setError(
        err instanceof Error && err.message === "registration_unavailable"
          ? "Cadastro temporariamente indisponível. Nenhum e-book foi enviado."
          : err instanceof Error && err.message === "delivery_rejected"
            ? "O envio foi recusado. Você pode tentar novamente."
            : err instanceof Error && err.message === "rate_limited"
              ? "Muitas tentativas. Aguarde e tente novamente mais tarde."
              : "Não foi possível confirmar o envio. Confira seu e-mail e entre em contato para verificar a solicitação.",
      );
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
      <div
        className={cn(
          "w-[92vw] max-w-sm mx-auto",
          "rounded-2xl shadow-2xl overflow-hidden",
          "animate-in fade-in zoom-in-95 duration-300",
          "bg-gradient-to-b from-[hsl(152,50%,12%)] to-[hsl(152,35%,8%)]",
          "border border-amber-400/30",
        )}
      >
        {/* Amber top bar */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500" />

        {/* Close button */}
        <button
          onClick={dismiss}
          className="absolute top-3.5 right-3.5 text-white/40 hover:text-white/80 transition-colors"
          aria-label="Fechar"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="px-7 pt-6 pb-7">
          {done ? (
            /* Success state */
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-green-400" />
              </div>
              <div>
                <p className="font-semibold text-white text-lg">E-book enviado! 🎉</p>
                <p className="text-sm text-white/60 mt-1.5 leading-relaxed">
                  Confira sua caixa de entrada e a pasta de spam.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-5">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/30 mb-3 text-2xl">
                  🎄
                </div>
                <h2
                  id="lead-popup-title"
                  className="font-display text-xl font-bold text-white leading-tight"
                >
                  Guia Gratuito de <span className="text-amber-400">Natal Low Carb</span>
                </h2>
                <p className="text-white/60 text-sm mt-2 leading-relaxed">
                  Fillipe David preparou um guia especial pra você aproveitar as festas sem abrir
                  mão dos resultados.
                </p>
              </div>

              {/* Mini benefit list */}
              <ul className="space-y-1.5 mb-5">
                {popupBenefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-white/70">
                    <ChevronRight className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu primeiro nome"
                  className="h-12 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-400/60 focus:bg-white/15"
                  required
                  autoFocus
                  disabled={loading}
                />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail"
                  className="h-12 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-400/60 focus:bg-white/15"
                  required
                  disabled={loading}
                />
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="WhatsApp com DDD"
                  className="h-12 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-400/60 focus:bg-white/15"
                  required
                  disabled={loading}
                />

                <label className="flex items-start gap-2 text-xs text-white/50 cursor-pointer pt-0.5">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    disabled={loading}
                    className="mt-0.5 accent-amber-400"
                  />
                  <span>
                    Autorizo o uso dos meus dados conforme a{" "}
                    <a
                      href="/privacidade"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-white/80"
                    >
                      Política de Privacidade
                    </a>
                    .
                  </span>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="text-xs text-red-400 bg-red-900/30 px-3 py-2 rounded-lg border border-red-500/20"
                  >
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={loading || !name.trim() || !email.trim() || phoneDigits.length < 10 || !consent}
                  className="w-full h-12 rounded-xl font-bold mt-1 bg-amber-400 hover:bg-amber-300 text-gray-900 shadow-lg shadow-amber-500/20"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Enviando…
                    </>
                  ) : (
                    "Sim, quero receber grátis"
                  )}
                </Button>
              </form>

              <button
                type="button"
                onClick={dismiss}
                className="w-full text-center text-xs text-white/30 hover:text-white/60 transition-colors mt-4"
              >
                Não, prefiro comer sem estratégia
              </button>
            </>
          )}
        </div>
      </div>
    </AccessibleModal>
  );
};

export default LeadCapturePopup;
