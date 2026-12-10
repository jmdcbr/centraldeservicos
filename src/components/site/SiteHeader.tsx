import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Gift, Menu, Snowflake, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappLink } from "@/lib/site";
import logo from "@/assets/logo-marca.png";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/servicos", label: "Serviços" },
  { to: "/natal", label: "Natal" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <img src={logo} alt="Central de Serviços" className="h-12 w-auto md:h-14" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={
                n.to === "/natal"
                  ? "relative inline-flex items-center gap-1.5 rounded-full bg-xmas-red px-4 py-2 text-sm font-extrabold text-primary-foreground border-2 border-xmas-gold shadow-card transition-transform hover:-translate-y-0.5"
                  : "rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              }
              activeProps={n.to === "/natal" ? {} : { className: "text-primary bg-secondary" }}
              activeOptions={{ exact: true }}
            >
              {n.to === "/natal" && <Gift className="size-4 text-xmas-gold" />}
              {n.label}
              {n.to === "/natal" && <Snowflake className="size-3.5 animate-twinkle text-xmas-gold" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="whatsapp" className="hidden rounded-full sm:inline-flex">
            <a href={whatsappLink("Olá! Gostaria de um orçamento.")} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-4" />
              Orçamento
            </a>
          </Button>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="rounded-full p-2 text-primary md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-card px-5 pb-5 md:hidden">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className={
                n.to === "/natal"
                  ? "flex items-center gap-2 border-b border-border/60 py-3 font-extrabold text-xmas-red"
                  : "block border-b border-border/60 py-3 font-semibold text-foreground"
              }
              activeProps={{ className: "text-highlight" }}
              activeOptions={{ exact: true }}
            >
              {n.to === "/natal" && <Gift className="size-4 text-xmas-gold" />}
              {n.label}
              {n.to === "/natal" && <Snowflake className="size-3.5 animate-twinkle text-xmas-gold" />}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
