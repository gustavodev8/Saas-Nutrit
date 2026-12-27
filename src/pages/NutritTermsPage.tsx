import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const CONTACT_EMAIL = "gustavu.dev@gmail.com";

const SECTIONS = [
  {
    title: "1. O serviço",
    text: "O Nutrit é um sistema de gestão de consultório para nutricionistas: pacientes, agenda, prontuário e planos alimentares.",
  },
  {
    title: "2. Sua conta",
    text: "Você é responsável pelos dados informados no cadastro, por guardar a sua senha e pelo que for feito com o seu acesso.",
  },
  {
    title: "3. Período gratuito e assinatura",
    text: "A conta nova tem 30 dias gratuitos, contados a partir da confirmação do e-mail. Depois disso, o uso depende da assinatura mensal de R$ 79,90, contratada dentro do sistema.",
  },
  {
    title: "4. Responsabilidade profissional",
    text: "Os cálculos, modelos e protocolos do sistema são apoio ao trabalho. A avaliação, a conduta e a prescrição são de responsabilidade do nutricionista, que deve seguir as normas do seu conselho.",
  },
  {
    title: "5. Dados dos pacientes",
    text: "O nutricionista deve ter base legal para cadastrar os dados dos seus pacientes. O tratamento está descrito na Política de Privacidade.",
  },
];

export default function NutritTermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
        <div className="flex items-start gap-4">
          <FileText className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Termos de Uso do Nutrit</h1>
            <p className="mt-1 text-sm text-muted-foreground">Última atualização: dezembro de 2026</p>
          </div>
        </div>
        {SECTIONS.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="font-semibold">{section.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{section.text}</p>
          </section>
        ))}
        <p className="text-sm text-muted-foreground">
          <Link to="/privacidade" className="underline underline-offset-4">Política de Privacidade</Link>
          {" · "}
          <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </main>
    </div>
  );
}
