import { ArrowRight } from "lucide-react";
import type { Partner } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Logo da marca com o rótulo "Também oferecemos" e, quando houver, o link do site de compras. */
export function PartnerBadge({ partner, className, onDark = false }: { partner: Partner; className?: string; onDark?: boolean }) {
  const logo = (
    <img
      src={partner.logo}
      alt={`Logo ${partner.name}`}
      className="h-16 w-64 max-w-full rounded-lg bg-card p-2 object-contain"
      loading="lazy"
    />
  );
  return (
    <div className={cn("flex w-full min-w-0 flex-col items-start gap-3", className)}>
      {partner.site ? (
        <a href={partner.site.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir loja ${partner.name}`} className="block w-full max-w-64 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
          {logo}
        </a>
      ) : logo}
      <p className={cn("text-xs font-semibold uppercase tracking-widest", onDark ? "text-primary-foreground/80" : "text-muted-foreground")}>
        Também oferecemos
        <span className={cn("mt-1 block text-sm normal-case tracking-normal", onDark ? "text-primary-foreground" : "text-primary")}>
          {partner.name} – {partner.offer}
        </span>
      </p>
      {partner.site && (
        <a
          href={partner.site.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("inline-flex w-full min-w-0 items-center gap-1.5 text-sm font-bold underline underline-offset-4", onDark ? "text-primary-foreground decoration-accent" : "text-highlight")}
        >
          <span className="min-w-0 break-words">{partner.site.label}</span>
          <ArrowRight className="size-4 shrink-0" />
        </a>
      )}
    </div>
  );
}
