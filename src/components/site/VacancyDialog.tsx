import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { JOBS, jobApplicationLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function VacancyDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-display text-3xl text-primary">Vagas abertas</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Escolha a função e fale com a gente no WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <ul className="grid gap-3">
          {JOBS.map((job) => (
            <li
              key={job.title}
              className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-3"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-highlight">
                <job.icon className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-extrabold text-primary">{job.title}</span>
              </span>
              <Button asChild variant="whatsapp" size="sm" className="shrink-0 rounded-full">
                <a
                  href={jobApplicationLink(job.title)}
                  aria-label={`Tenho interesse: ${job.title}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon className="size-4" />
                  Quero
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
