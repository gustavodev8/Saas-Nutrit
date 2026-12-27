import { ArrowLeft, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const CONTACT_EMAIL = "gustavu.dev@gmail.com";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Quem trata os dados",
    body: [
      "O Nutrit é um sistema de gestão de consultório para nutricionistas. Em relação aos dados dos pacientes, o nutricionista que os cadastra é o controlador e o Nutrit atua como operador, tratando-os para que o sistema funcione.",
      "Em relação aos dados da conta do profissional (cadastro, acesso e assinatura), o Nutrit é o controlador.",
    ],
  },
  {
    title: "2. Dados tratados",
    body: [
      "Do profissional: nome, e-mail, senha (armazenada de forma cifrada), dados do consultório e da assinatura.",
      "Dos pacientes, conforme o profissional registrar: identificação e contato, dados de saúde, anamnese, medidas, exames, consultas, planos alimentares, treinos e prescrições.",
    ],
  },
  {
    title: "3. Para que são usados",
    body: [
      "Manter a sua conta, exibir e salvar os prontuários, gerar documentos, enviar os e-mails que você solicitar e cobrar a assinatura. Os dados não são vendidos.",
    ],
  },
  {
    title: "4. Fornecedores envolvidos",
    body: [
      "Vercel (hospedagem do site), servidor próprio com Supabase (banco de dados e autenticação), Resend (envio de e-mails) e Mercado Pago (pagamentos). A busca de alimentos pode consultar a base pública Open Food Facts, enviando apenas o termo pesquisado.",
    ],
  },
  {
    title: "5. Guarda e exclusão",
    body: [
      "Os dados são mantidos enquanto a conta existir ou pelo prazo que a lei e os conselhos profissionais exigirem. Arquivar um paciente o retira das listas, sem apagar o prontuário.",
    ],
  },
  {
    title: "6. Seus direitos (LGPD)",
    body: [
      "Você pode pedir confirmação do tratamento, acesso, correção, portabilidade, anonimização ou exclusão. Pacientes devem falar primeiro com o nutricionista que os atende.",
    ],
  },
];

export default function NutritPrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
        <div className="flex items-start gap-4">
          <Shield className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Política de Privacidade do Nutrit</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Última atualização: dezembro de 2026
            </p>
          </div>
        </div>
        {SECTIONS.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="font-semibold">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <section className="space-y-2">
          <h2 className="font-semibold">7. Contato</h2>
          <p className="text-sm text-muted-foreground">
            <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}
