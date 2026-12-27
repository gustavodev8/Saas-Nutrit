import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Building2, KeyRound, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { workspaceSupabase } from "@/lib/workspaceSupabase";
import { WorkspaceAuthLayout } from "@/components/workspace/WorkspaceAuthLayout";

type Step = "form" | "verify";

/** Sequência das etapas do cadastro — usada para anunciar "Etapa X de Y". */
const STEP_SEQUENCE: Step[] = ["form", "verify"];
const TOTAL_STEPS = STEP_SEQUENCE.length;

const WORKSPACE_NAME_KEY = "ws_signup_clinic_name";

export default function WorkspaceSignupPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("form");
  const [clinicName, setClinicName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  /** Topo de cada etapa (formulário e bloco de verificação) — recebe o foco ao trocar de etapa. */
  const formRegionRef = useRef<HTMLFormElement>(null);
  const verifyRegionRef = useRef<HTMLDivElement>(null);
  /** Etapa exibida antes da atual — evita roubar o foco na montagem inicial da página. */
  const previousStepRef = useRef<Step | null>(null);

  // Ao mudar de etapa o foco vai para o topo da nova etapa; na montagem inicial o foco não é mexido.
  useEffect(() => {
    if (previousStepRef.current !== null && previousStepRef.current !== step) {
      const target = step === "verify" ? verifyRegionRef.current : formRegionRef.current;
      target?.focus();
    }
    previousStepRef.current = step;
  }, [step]);

  const stepNumber = STEP_SEQUENCE.indexOf(step) + 1;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("As senhas não conferem.");
      return;
    }
    if (password.length < 8) {
      setError("A senha deve ter pelo menos 8 caracteres.");
      return;
    }

    setLoading(true);
    try {
      // Store clinic name so the callback can create the workspace
      try {
        sessionStorage.setItem(WORKSPACE_NAME_KEY, clinicName.trim());
      } catch {
        // Signup metadata still carries the workspace name when storage is unavailable.
      }

      const { error: signUpError } = await workspaceSupabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: { workspace_name: clinicName.trim() },
          emailRedirectTo: `${window.location.origin}/workspace`,
        },
      });

      if (signUpError) {
        const msg = signUpError.message.toLowerCase();
        if (msg.includes("already registered")) {
          setError("Este e-mail já possui uma conta. Faça login.");
        } else if (msg.includes("invitation") || msg.includes("invite")) {
          setError("O cadastro está disponível apenas por convite. Entre em contato para obter acesso.");
        } else if (msg.includes("sending") || msg.includes("smtp") || signUpError.status === 500) {
          // O servidor de autenticação não conseguiu enviar o e-mail de confirmação.
          setError("Não conseguimos enviar o e-mail de confirmação agora. Tente novamente em alguns minutos ou fale com o suporte.");
        } else if (msg.includes("rate limit") || signUpError.status === 429) {
          setError("Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo.");
        } else {
          setError("Não foi possível criar sua conta. Verifique os dados e tente novamente.");
        }
        return;
      }

      setStep("verify");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Região viva: anuncia a etapa atual ("Etapa X de Y") sempre que ela muda. */}
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        Etapa {stepNumber} de {TOTAL_STEPS}
      </p>

      {step === "verify" ? (
        <WorkspaceAuthLayout title="Verifique seu e-mail" eyebrow="Confirmação de conta" centered>
          <div
            ref={verifyRegionRef}
            tabIndex={-1}
            role="group"
            aria-label={`Etapa ${stepNumber} de ${TOTAL_STEPS}: verifique seu e-mail`}
            className="text-center focus:outline-none"
          >
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Mail size={23} aria-hidden="true" />
            </span>
            <p className="text-sm leading-6 text-muted-foreground dark:text-zinc-300">
              Se <strong>{email}</strong> ainda não tinha conta, enviamos um link de confirmação.
              Clique no link para ativar sua conta e acessar o workspace.
            </p>
            <div className="mt-6 rounded-xl border border-border/70 bg-background px-4 py-4 text-sm leading-6 text-muted-foreground dark:bg-white/5 dark:text-zinc-300">
              <p>Já tem uma conta com esse e-mail? Nesse caso nenhum link é enviado.</p>
              <p className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
                <button
                  type="button"
                  className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => navigate("/workspace/login")}
                >
                  Ir para o login
                </button>
                <Link
                  className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  to="/workspace/forgot-password"
                >
                  Redefinir minha senha
                </Link>
              </p>
            </div>
          </div>
        </WorkspaceAuthLayout>
      ) : (
        <WorkspaceAuthLayout
          tab="signup"
          title="Criar workspace"
          eyebrow="30 dias grátis · R$79,90/mês"
          description="Crie seu workspace. O período gratuito começa após a confirmação do e-mail."
          footer={
            <>
              Já tem uma conta?{" "}
              <Link
                className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                to="/workspace/login"
              >
                Entrar
              </Link>
            </>
          }
        >
          <form
            ref={formRegionRef}
            tabIndex={-1}
            aria-label={`Etapa ${stepNumber} de ${TOTAL_STEPS}: dados do workspace`}
            className="space-y-4 focus:outline-none"
            onSubmit={handleSubmit}
          >
            <div className="space-y-2">
              <Label htmlFor="clinic-name">Nome da clínica ou consultório</Label>
              <div className="relative">
                <Building2
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="clinic-name"
                  className="h-12 rounded-xl pl-10"
                  placeholder="Ex: Clínica Nutrição Bem Estar"
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  maxLength={120}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-email">E-mail profissional</Label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="signup-email"
                  className="h-12 rounded-xl pl-10"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-password">Senha</Label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="signup-password"
                  className="h-12 rounded-xl pl-10"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Mínimo 8 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-confirm">Confirmar senha</Label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="signup-confirm"
                  className="h-12 rounded-xl pl-10"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-3 text-sm text-destructive dark:border-red-400/40 dark:bg-red-400/10 dark:text-red-200"
              >
                {error}
              </p>
            )}

            <Button type="submit" className="h-12 w-full rounded-xl bg-[#f2936f] text-base font-semibold text-[#3a1d12] shadow-[0_10px_24px_-12px_rgba(235,120,80,0.6)] hover:bg-[#ee8460]" disabled={loading}>
              {loading && <Loader2 className="motion-safe:animate-spin" aria-hidden="true" />}
              Criar conta grátis
            </Button>
          </form>

          <p className="mt-5 border-t border-border/70 pt-4 text-center text-xs leading-5 text-muted-foreground dark:text-zinc-300">
            Ao criar sua conta você concorda com os nossos{" "}
            <Link to="/termos" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">termos de uso</Link>. O período gratuito de 30
            dias começa após a confirmação do e-mail.
          </p>
        </WorkspaceAuthLayout>
      )}
    </>
  );
}
