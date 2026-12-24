import NutritLanding from "@/components/landing/NutritLanding";

type PublicSaaSLandingPageProps = {
  accessRequestsEnabled?: boolean;
};

// Landing de vendas pública (modo piloto SaaS). A implementação visual vem da referência do Lovable.
export default function PublicSaaSLandingPage({ accessRequestsEnabled = false }: PublicSaaSLandingPageProps) {
  return <NutritLanding accessRequestsEnabled={accessRequestsEnabled} />;
}
