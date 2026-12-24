import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Bell, CalendarDays, Check, CheckCircle2, ChevronRight, CircleCheck, ClipboardList, Clock3, Leaf, Mail, Menu, MessageCircle, Moon, Play, ShieldCheck, Smartphone, Sparkles, Sun, Users, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SaaSAccessRequestForm, { type SaaSAccessRequest } from "@/components/saas/SaaSAccessRequestForm";
import { submitWorkspaceAccessRequest } from "@/lib/workspaceAccessRequests";
import { BookingMockup, Brand, DashboardMockup } from "./NutritMockups";
import "./nutrit-landing.css";

// Rotas reais do app (SPA): nada de URL absoluta, assim funciona em prévia e em produção.
const SIGNUP = "/workspace/signup";
const LOGIN = "/workspace/login";

const features = [
  { icon: Users, title: "Cada paciente, uma história.", text: "Cadastro e histórico reunidos. Conheça cada detalhe, sem procurar em mil lugares.", label: "PACIENTES" },
  { icon: CalendarDays, title: "Uma agenda que trabalha por você.", text: "Seu paciente escolhe o melhor horário pelo seu link de agendamento online.", label: "AGENDA ONLINE" },
  { icon: ClipboardList, title: "A evolução sempre por perto.", text: "Registre consultas e acompanhe a evolução dos seus pacientes com clareza.", label: "PRONTUÁRIO" },
  { icon: Leaf, title: "Planos alimentares sem retrabalho.", text: "Monte o plano do paciente e mantenha tudo ligado ao acompanhamento individual.", label: "PLANOS ALIMENTARES" },
  { icon: Bell, title: "Menos faltas. Mais presença.", text: "Lembretes automáticos por e-mail para o paciente não esquecer da consulta.", label: "LEMBRETES" },
  { icon: Smartphone, title: "Seu consultório vai com você.", text: "Acesse do celular ou do computador, no consultório, em casa ou onde precisar.", label: "EM QUALQUER LUGAR" },
];

const faqs: Array<[string, string]> = [
  ["Como funciona o período gratuito?", "São 30 dias grátis, que começam depois que você confirma o e-mail. Depois disso, o plano custa R$79,90 por mês."],
  ["Meus dados e os dos pacientes ficam seguros?", "A privacidade é essencial no cuidado com seus pacientes. Consulte a política de privacidade do Nutrit para conhecer as condições de tratamento, armazenamento e proteção dos dados."],
  ["Funciona no celular?", "Sim. Acesse o Nutrit pelo navegador do celular, tablet ou computador, com conexão à internet."],
  ["Como o paciente agenda?", "Você compartilha seu link de agendamento no Instagram ou no WhatsApp. O paciente escolhe um horário disponível e informa seus dados para marcar a consulta."],
  ["Preciso instalar alguma coisa?", "Não. O Nutrit funciona direto no navegador. Basta criar sua conta e entrar."],
];

function TrialButton({ children = "Começar teste grátis", className = "" }: { children?: ReactNode; className?: string }) {
  return <Link to={SIGNUP} className={`cta-button ${className}`}>{children}<ArrowRight size={17} /></Link>;
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

type NutritLandingProps = { accessRequestsEnabled?: boolean };

export default function NutritLanding({ accessRequestsEnabled = false }: NutritLandingProps) {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const previous = document.title;
    document.title = "Nutrit — Seu consultório organizado, seu tempo de volta";
    return () => { document.title = previous; };
  }, []);

  const handleAccessRequest = (request: SaaSAccessRequest) => submitWorkspaceAccessRequest({
    applicantName: request.name,
    professionalEmail: request.professionalEmail,
    phone: request.whatsapp,
    crn: request.crn,
    needCategory: request.needCategory,
    consent: request.consent,
    website: request.website,
  });

  return (
    <div className={`nl ${dark ? "dark" : ""}`}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" aria-label="Nutrit, início"><Brand /></Link>
          <nav className="desktop-nav" aria-label="Menu principal"><a href="#funcionalidades">Funcionalidades</a><a href="#planos">Plano</a><a href="#duvidas">Dúvidas</a></nav>
          <div className="header-actions">
            <button type="button" className="theme-button" onClick={() => setDark(!dark)} aria-label={dark ? "Ativar modo claro" : "Ativar modo escuro"}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <Link to={LOGIN} className="login-link">Entrar <ArrowUpRight size={14} /></Link>
            <TrialButton className="header-trial">Teste grátis</TrialButton>
            <button type="button" className="mobile-menu-button" aria-label={menu ? "Fechar menu" : "Abrir menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Menu do celular">
            {[["Funcionalidades", "funcionalidades"], ["Plano", "planos"], ["Dúvidas", "duvidas"]].map(([name, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{name}<ChevronRight size={16} /></a>
            ))}
            <Link to={LOGIN}>Entrar no Nutrit <ArrowUpRight size={16} /></Link>
          </nav>
        )}
      </header>

      <main id="conteudo">
        <section className="hero">
          <div className="hero-decoration decoration-one" /><div className="hero-decoration decoration-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-badge"><span className="online-dot" /> Feito para quem cuida de pessoas</span>
              <h1>Seu consultório de nutrição<br className="desktop-break" /> organizado.<br /><span>Seu tempo de volta.</span></h1>
              <p className="hero-promise">Pacientes, agenda, consultas e planos alimentares.<br />Tudo em um só lugar.</p>
              <p className="hero-description">Agenda online, prontuário e planos alimentares para você focar no paciente, não na planilha.</p>
              <div className="hero-actions">
                <TrialButton />
                <a className="secondary-button" href="#como-funciona"><span className="play-icon"><Play size={12} fill="currentColor" /></span>Ver como funciona</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="mockup-caption"><Sparkles size={15} /> Sua rotina, mais leve.</div>
              <DashboardMockup />
              <span className="mockup-disclaimer">Prévia ilustrativa · todos os dados são fictícios</span>
              <div className="hero-scribble"><svg viewBox="0 0 80 40" aria-hidden="true"><path d="M5 8 Q25 45 67 16 M57 13 L70 13 L65 26" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg><span>Organização que acolhe.</span></div>
            </div>
          </div>
          <div className="container">
            <div className="trust-strip"><span><ShieldCheck />30 dias grátis</span><span><Clock3 />Cadastro por e-mail</span><span><CheckCircle2 />Dados protegidos</span></div>
          </div>
        </section>

        <section className="problem-section section-space">
          <div className="container">
            <SectionHeading eyebrow="MENOS CAOS. MAIS CUIDADO." title="Sua rotina não precisa ser tão complicada." text="Você escolheu cuidar de pessoas. Não de planilhas." />
            <div className="comparison-grid reveal">
              <div className="comparison-card before">
                <span className="comparison-label"><MessageCircle size={17} /> Parece familiar?</span>
                <h3>Quando tudo fica espalhado...</h3>
                {["Pacientes perdidos entre conversas no WhatsApp", "Horários vazios e faltas sem aviso", "Planos alimentares em arquivos soltos", "Planilhas que nunca estão atualizadas"].map((t) => <p key={t}><X size={16} />{t}</p>)}
                <span className="comparison-foot">Mais tarefas. Menos tempo para você.</span>
              </div>
              <div className="comparison-card after">
                <span className="comparison-label"><Leaf size={18} /> Com o Nutrit, é diferente</span>
                <h3>Um lugar para tudo fluir.</h3>
                {["Cada paciente com seu histórico organizado", "Agenda online e lembretes automáticos", "Planos alimentares ligados ao acompanhamento", "Informações sempre à mão e atualizadas"].map((t) => <p key={t}><CircleCheck size={17} />{t}</p>)}
                <span className="comparison-foot">Mais organização. Mais presença.</span>
              </div>
            </div>
          </div>
        </section>

        <section id="funcionalidades" className="features-section section-space">
          <div className="container">
            <SectionHeading eyebrow="TUDO CONECTADO A VOCÊ" title="Seu consultório inteiro. Em um só lugar." text="Do primeiro agendamento ao próximo retorno, o Nutrit cuida da organização." />
            <div className="feature-grid">
              {features.map(({ icon: Icon, title, text, label }) => (
                <article className="feature-card reveal" key={label}>
                  <div className="feature-icon"><Icon size={24} /></div>
                  <span className="feature-label">{label}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ArrowUpRight size={20} className="feature-arrow" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="steps-section section-space">
          <div className="container">
            <SectionHeading eyebrow="SIMPLES DESDE O PRIMEIRO DIA" title="Começar é mais fácil do que parece." text="Sem instalação. Sem complicação. Só o que você precisa." />
            <div className="steps-grid reveal">
              {[["Crie sua conta", "Um cadastro simples para abrir as portas do seu consultório digital."], ["Cadastre seus pacientes e horários", "Organize suas informações e defina quando quer atender."], ["Compartilhe seu link de agendamento", "Coloque no Instagram ou envie pelo WhatsApp. Pronto!"]].map(([title, text], i) => (
                <article className="step" key={title}><span className="step-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
            <div className="center-cta"><TrialButton /></div>
          </div>
        </section>

        <section className="booking-section">
          <div className="container booking-grid">
            <div className="booking-visual reveal">
              <div className="booking-background-circle" />
              <BookingMockup />
              <div className="booking-floating"><CalendarDays size={20} /><span><b>Seu próximo paciente?</b><small>A um link de distância.</small></span></div>
            </div>
            <div className="booking-copy">
              <span className="eyebrow">SUA AGENDA, DE PORTAS ABERTAS</span>
              <h2>O paciente agenda.<br />Você se dedica<br /><span>ao que importa.</span></h2>
              <p>Um link só seu, para o paciente escolher o melhor horário. Sem troca de mensagens, sem idas e vindas.</p>
              <div className="booking-benefits">
                {["Compartilhe no Instagram e no WhatsApp", "Mostre apenas seus horários disponíveis", "Ganhe mais tempo para cada atendimento"].map((t) => <span key={t}><CheckCircle2 size={18} />{t}</span>)}
              </div>
              <TrialButton>Quero minha agenda organizada</TrialButton>
              <small>Mockup demonstrativo da experiência de agendamento.</small>
            </div>
          </div>
        </section>

        <section id="planos" className="pricing-section section-space">
          <div className="container">
            <SectionHeading eyebrow="UM PLANO, SEM COMPLICAÇÃO" title="30 dias para começar." text="Crie seu workspace. O período gratuito começa após a confirmação do e-mail." />
            <div className="pricing-grid" style={{ gridTemplateColumns: "minmax(0, 420px)", justifyContent: "center" }}>
              <article className="pricing-card featured reveal">
                <div className="recommended"><Sparkles size={14} /> 30 dias grátis</div>
                <span className="plan-name">Plano Nutrit</span>
                <p className="plan-tag">Tudo o que o consultório precisa</p>
                <div className="plan-price">R$79,90<small>por mês, depois do período gratuito</small></div>
                <TrialButton>Criar meu workspace</TrialButton>
                {["Cadastro e histórico de pacientes", "Agenda e registro de consultas", "Link de agendamento online", "Planos alimentares", "Acesso no celular e computador"].map((t) => <span className="plan-item" key={t}><Check size={17} />{t}</span>)}
              </article>
            </div>
            {accessRequestsEnabled && (
              <div id="solicitar-acesso" className="reveal" style={{ maxWidth: 560, margin: "56px auto 0" }}>
                <h3 style={{ fontSize: 18, fontWeight: 650 }}>Prefere falar com a equipe?</h3>
                <p className="pricing-note" style={{ textAlign: "left", marginBottom: 20 }}>Envie um pedido para contato. O pedido não cria usuário nem workspace.</p>
                <SaaSAccessRequestForm onSubmit={handleAccessRequest} />
              </div>
            )}
          </div>
        </section>

        <section id="duvidas" className="faq-section section-space">
          <div className="container faq-grid">
            <div>
              <span className="eyebrow">PODE PERGUNTAR</span>
              <h2>Suas dúvidas,<br />sem complicação.</h2>
              <p>Para você começar com tranquilidade<br />e fazer a escolha certa.</p>
              <div className="faq-decoration"><MessageCircle size={44} /><span>Estamos do seu lado.</span></div>
            </div>
            <Accordion type="single" collapsible className="faq-list">
              {faqs.map(([question, answer], i) => (
                <AccordionItem value={`faq-${i}`} key={question}>
                  <AccordionTrigger>{question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="final-section">
          <div className="container">
            <div className="final-banner">
              <div className="final-leaf"><Leaf /></div>
              <span className="eyebrow">SEU PRÓXIMO CAPÍTULO COMEÇA AQUI</span>
              <h2>Comece hoje a atender<br />com mais organização.</h2>
              <p>Menos planilhas. Mais pacientes bem cuidados. Mais você.</p>
              <TrialButton />
              <span className="final-note"><ShieldCheck size={15} /> 30 dias grátis após confirmar o e-mail</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div><Link to="/" aria-label="Nutrit, voltar ao início"><Brand /></Link><p>Organização para você.<br />Cuidado para seus pacientes.</p></div>
            <div className="footer-links"><b>Explore</b><a href="#funcionalidades">Funcionalidades</a><a href="#planos">Plano</a><a href="#duvidas">Dúvidas</a></div>
            <div className="footer-links"><b>Seu Nutrit</b><Link to={LOGIN}>Entrar <ArrowUpRight size={13} /></Link><Link to={SIGNUP}>Começar teste grátis <ArrowUpRight size={13} /></Link></div>
            <div className="footer-links"><b>Privacidade</b><Link to="/privacidade">Política de privacidade</Link><a href="mailto:gustavu.dev@gmail.com"><Mail size={15} aria-hidden="true" />Contato para privacidade</a></div>
          </div>
          <div className="footer-bottom"><span>© Nutrit 2026. Todos os direitos reservados.</span><span className="made-with">Feito para cuidar</span></div>
        </div>
      </footer>
    </div>
  );
}
