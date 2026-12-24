import { ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, ClipboardList, CreditCard, LayoutDashboard, Leaf, MoreHorizontal, Settings, Users, type LucideIcon } from "lucide-react";

export function Brand({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand ${small ? "brand-small" : ""}`}>
      <span className="brand-symbol"><Leaf strokeWidth={2.4} /></span>nutrit<span className="brand-dot">.</span>
    </span>
  );
}

const navItems: Array<[LucideIcon, string]> = [
  [LayoutDashboard, "Visão geral"],
  [Users, "Pacientes"],
  [CalendarDays, "Agenda"],
  [ClipboardList, "Consultas"],
  [CreditCard, "Pagamentos"],
];
const stats: Array<[LucideIcon, string, string, string]> = [
  [Users, "Pacientes ativos", "124", "+12 este mês"],
  [CalendarDays, "Consultas hoje", "6", "2 realizadas"],
  [CreditCard, "Recebido no mês", "R$ 4.850", "↑ 18% este mês"],
];
const appointments = [
  ["09:00", "AM", "Ana Martins", "Consulta de retorno", "Confirmada"],
  ["10:30", "RC", "Rafael Costa", "Primeira consulta", "Confirmada"],
  ["14:00", "JS", "Julia Santos", "Consulta de retorno", "Agendada"],
];

export function DashboardMockup() {
  return (
    <div className="dashboard-wrap" role="img" aria-label="Prévia ilustrativa do painel Nutrit, com dados fictícios">
      <div className="browser-bar"><div className="browser-dots"><i /><i /><i /></div><span><span className="tiny-lock">♧</span> nutrit.online</span><MoreHorizontal size={15} /></div>
      <div className="dashboard">
        <aside className="dash-sidebar">
          <Brand small />
          <div className="workspace-name">CONSULTÓRIO</div>
          {navItems.map(([Icon, name], i) => (
            <div key={name} className={`dash-nav ${i === 0 ? "selected" : ""}`}><Icon size={15} />{name}</div>
          ))}
          <div className="dash-bottom"><Settings size={14} /> Configurações<div className="dash-profile"><span className="avatar">CL</span><span>Camila Lima<small>Nutricionista</small></span></div></div>
        </aside>
        <div className="dash-main">
          <div className="dash-top"><div><h3>Bom dia, Camila <span>☀️</span></h3><p>Vamos cuidar de mais pessoas hoje?</p></div><div className="dash-date"><CalendarDays size={12} /> 18 de maio, 2026</div></div>
          <div className="dash-stats">
            {stats.map(([Icon, label, value, note]) => (
              <div className="dash-stat" key={label}><span>{label}<Icon size={14} /></span><strong>{value}</strong><small>{note}</small></div>
            ))}
          </div>
          <div className="dash-agenda">
            <div className="dash-section-title"><h4>Próximas consultas</h4><span>Ver agenda <ArrowUpRight size={12} /></span></div>
            {appointments.map(([hour, initial, name, type, status]) => (
              <div className="appointment" key={name}><span className="appt-hour">{hour}</span><span className="avatar">{initial}</span><span className="appt-person"><b>{name}</b><small>{type}</small></span><span className={`status ${status === "Agendada" ? "pending" : ""}`}>{status}</span><MoreHorizontal size={15} /></div>
            ))}
          </div>
          <div className="dash-footer"><span><span className="online-dot" /> Seu consultório está em dia</span><span>Prévia ilustrativa</span></div>
        </div>
      </div>
      <div className="floating-note"><span className="note-icon"><Check size={18} /></span><span><b>Consulta confirmada!</b><small>Mais tempo para cuidar.</small></span><span className="spark">✦</span></div>
    </div>
  );
}

export function BookingMockup() {
  return (
    <div className="booking-mockup" role="img" aria-label="Exemplo fictício de agendamento visto pelo paciente">
      <div className="browser-bar"><div className="browser-dots"><i /><i /><i /></div><span>nutrit.online/agendar/camila-lima</span><MoreHorizontal size={15} /></div>
      <div className="booking-inner">
        <div className="booking-avatar">CL<Leaf size={18} /></div>
        <h3>Dra. Camila Lima</h3>
        <p>Nutricionista · CRN fictício</p>
        <span className="booking-tag">Consulta de nutrição · 50 min</span>
        <div className="month"><ChevronLeft size={16} /><b>Maio 2026</b><ChevronRight size={16} /></div>
        <div className="calendar-grid">
          {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => <small key={i}>{d}</small>)}
          {Array.from({ length: 28 }, (_, i) => <span key={i} className={i === 17 ? "day-selected" : i < 17 ? "day-muted" : ""}>{i + 1}</span>)}
        </div>
        <div className="time-slots"><span>09:00</span><span className="time-selected">10:30</span><span>14:00</span></div>
        <div className="booking-confirm">Confirmar agendamento <Check size={15} /></div>
        <small className="booking-powered">Feito com <Brand small /> · Exemplo ilustrativo</small>
      </div>
    </div>
  );
}
