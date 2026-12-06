import { useState } from "react";
import { Mail, CheckCircle2, ArrowRight, Loader2, ChevronRight, Star, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { requestFreeEbook } from "@/lib/requestFreeEbook";

const benefits = [
  "Mais de 20 receitas low carb prontas para as festas — do aperitivo à sobremesa",
  "Substituições inteligentes que mantêm o sabor sem sabotar seus resultados",
  "Cardápios prontos para Natal e Réveillon — fáceis de preparar em casa",
  "Estratégia prática para comer o que gosta e manter o foco",
];

const FreeEbookSection = () => {
  const { ref, isVisible, hiddenClass } = useScrollAnimation();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;

    setStatus("loading");
    try {
      await requestFreeEbook(name, email);
      setStatus("done");
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.message === "registration_unavailable"
          ? "Cadastro temporariamente indisponível. Nenhum e-book foi enviado."
          : error instanceof Error && error.message === "delivery_rejected"
            ? "O envio foi recusado. Você pode tentar novamente."
            : error instanceof Error && error.message === "rate_limited"
              ? "Muitas tentativas. Aguarde e tente novamente mais tarde."
              : "Não foi possível confirmar o envio. Confira seu e-mail e entre em contato para verificar a solicitação.",
      );
      setStatus("error");
    }
  };

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-[hsl(152,50%,14%)] to-[hsl(152,30%,8%)]">
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Decorative glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      {/* Christmas snowflake accents */}
      <div
        className="absolute top-8 left-6 text-5xl opacity-[0.06] select-none pointer-events-none rotate-12"
        aria-hidden="true"
      >
        ❄
      </div>
      <div
        className="absolute top-20 right-8 text-3xl opacity-[0.05] select-none pointer-events-none -rotate-6"
        aria-hidden="true"
      >
        ❄
      </div>
      <div
        className="absolute bottom-10 left-12 text-4xl opacity-[0.05] select-none pointer-events-none rotate-45"
        aria-hidden="true"
      >
        ❄
      </div>

      <div
        ref={ref}
        className={`relative container mx-auto px-4 max-w-5xl transition-[opacity,transform] duration-700 ease-smooth ${
          isVisible ? "opacity-100 translate-y-0" : hiddenClass
        }`}
      >
        {/* Top badge */}
        <div className="flex justify-center mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Star className="h-3 w-3 fill-amber-400" />
            🎄 E-book 100% gratuito
            <Star className="h-3 w-3 fill-amber-400" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — copy */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                Curta as festas <span className="text-amber-400">sem abrir mão</span> da sua forma
              </h2>
              <p className="text-white/70 text-lg leading-relaxed max-w-md">
                O e-book que vai te mostrar como montar uma mesa de Natal e Réveillon incrível — sem
                culpa, sem privação e sem complicação.
              </p>
            </div>

            {/* Benefits */}
            <ul className="space-y-3">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center">
                    <ChevronRight className="h-3 w-3 text-amber-400" />
                  </div>
                  <span className="text-white/80 text-sm leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Authority */}
            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 rounded-full bg-primary/40 border border-primary/60 flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-sm">FD</span>
              </div>
              <div>
                <p className="text-white/90 text-sm font-semibold">Fillipe David</p>
                <p className="text-white/50 text-xs">Nutricionista Clínico e Esportivo</p>
              </div>
            </div>

            {/* Bonus */}
            <div className="flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 px-5 py-4">
              <div className="shrink-0 mt-0.5 w-8 h-8 rounded-lg bg-amber-400/20 flex items-center justify-center">
                <span className="text-amber-400 text-sm">🎁</span>
              </div>
              <div>
                <p className="text-amber-400 text-sm font-bold">
                  Bônus: consulta gratuita de 20 min
                </p>
                <p className="text-white/60 text-xs mt-0.5 leading-relaxed">
                  Quem adquirir qualquer e-book pago ganha uma consulta individual com Fillipe David
                  — sem custo adicional.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 mt-1.5 hover:underline"
                >
                  Ver e-books disponíveis <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="relative">
            {/* Card glow effect */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-amber-400/20 to-primary/20 blur-sm" />

            <div className="relative bg-white rounded-2xl p-5 sm:p-8 shadow-2xl">
              {status === "done" ? (
                <div className="flex flex-col items-center text-center gap-5 py-6">
                  <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-gray-900">
                      E-book a caminho! 🎉
                    </p>
                    <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                      Verifique sua caixa de entrada (e a pasta de spam, só por garantia).
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStatus("idle")}
                    className="rounded-full"
                  >
                    Solicitar novamente
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <p className="font-display text-xl font-bold text-gray-900 leading-tight">
                      Receba agora, <span className="text-primary">é gratuito</span>
                    </p>
                    <p className="text-sm text-gray-500">
                      Preencha abaixo e receba o material direto no seu e-mail em instantes.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                        👤
                      </span>
                      <Input
                        type="text"
                        placeholder="Seu primeiro nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="pl-10 h-12 rounded-xl border-gray-200 focus:border-primary text-gray-800 placeholder:text-gray-400"
                      />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="pl-10 h-12 rounded-xl border-gray-200 focus:border-primary text-gray-800 placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-gray-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      required
                      className="mt-0.5 accent-primary"
                    />
                    <span>
                      Autorizo o uso dos meus dados para cadastro e envio do material, conforme a{" "}
                      <a
                        href="/privacidade"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-primary"
                      >
                        Política de Privacidade
                      </a>
                      .
                    </span>
                  </label>

                  {status === "error" && (
                    <p role="alert" className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">
                      {errorMessage}
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-13 text-base rounded-xl font-bold gap-2 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
                    disabled={status === "loading" || !email || !consent}
                    style={{ height: "52px" }}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        Quero meu e-book gratuito agora <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>

                  {/* Social proof */}
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <div className="flex -space-x-1.5">
                      {["bg-green-400", "bg-emerald-500", "bg-teal-400"].map((c, i) => (
                        <div
                          key={i}
                          className={`w-6 h-6 rounded-full border-2 border-white ${c}`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-gray-400">
                      <span className="font-semibold text-gray-600">+1.200 pessoas</span> já
                      receberam
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeEbookSection;
