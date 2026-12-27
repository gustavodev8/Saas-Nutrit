import type { ReactNode } from "react";
import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";

interface SaaSPilotRouteGateProps {
  enabled: boolean;
  children: ReactNode;
}

const LEGACY_PREFIXES = ["/consultas", "/resultados", "/loja", "/blog", "/produto", "/portal", "/pagamento", "/saas-admin"];

export function SaaSPilotRouteGate({ enabled, children }: SaaSPilotRouteGateProps) {
  const { pathname } = useLocation();
  useEffect(() => {
    if (enabled) document.title = "Nutrit — Área clínica";
  }, [enabled]);

  // Telas do site legado ficam fora do SaaS; endereço que não existe cai na página 404.
  const isLegacyPath = LEGACY_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  if (enabled && isLegacyPath) {
    return <Navigate to="/workspace/login" replace />;
  }

  return children;
}
