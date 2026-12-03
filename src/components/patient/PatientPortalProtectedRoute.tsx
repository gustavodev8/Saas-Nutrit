import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { LeafLoader } from "@/components/workspace/LeafLoader";
import { usePatientPortalAuth } from "@/contexts/usePatientPortalAuth";

interface PatientPortalProtectedRouteProps {
  children: ReactNode;
}

export default function PatientPortalProtectedRoute({
  children,
}: PatientPortalProtectedRouteProps) {
  const { authReady, patientReady, userEmail, patient } = usePatientPortalAuth();
  const location = useLocation();

  if (!authReady || !patientReady) {
    // Evita a tela em branco durante a verificacao de acesso: o usuario precisa
    // de um sinal visivel e anunciado de que a pagina esta carregando.
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/20">
        <LeafLoader size="lg" label="Verificando acesso..." />
      </div>
    );
  }

  if (!userEmail) {
    return <Navigate to="/portal/login" state={{ from: location }} replace />;
  }

  if (!patient) {
    return <Navigate to="/portal/login?status=sem-acesso" replace />;
  }

  return <>{children}</>;
}
