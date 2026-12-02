import { createFileRoute } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VacancyDialog } from "@/components/site/VacancyDialog";
import { BUSINESS } from "@/lib/site";

export const Route = createFileRoute("/seja-nosso-parceiro")({
  head: () => ({
    meta: [
      { title: "Seja nosso parceiro | Central de Serviços" },
      {
        name: "description",
        content:
          "Oportunidades para técnico em ar-condicionado, técnico de refrigeração, pintor, serralheiro, vidraceiro e auxiliar prático na Central de Serviços.",
      },
      { property: "og:title", content: "Seja nosso parceiro | Central de Serviços" },
      {
        property: "og:description",
        content:
          "Oportunidades profissionais na Central de Serviços. Entre em contato pelo WhatsApp com a função de seu interesse.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ParceiroPage,
});

function ParceiroPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="roof-mark">
        <h1 className="text-display text-4xl text-primary md:text-6xl">Seja nosso parceiro</h1>
        <p className="mt-6 text-lg text-muted-foreground">{BUSINESS.name} · {BUSINESS.region}</p>
        <VacancyDialog>
          <Button variant="hero" size="xl" className="mt-8">
            <Briefcase /> Vaga de emprego
          </Button>
        </VacancyDialog>
      </div>
    </section>
  );
}
