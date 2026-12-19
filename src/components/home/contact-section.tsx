import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ContactForm } from "./contact-form";

type Props = { dict: Dictionary };

export function ContactSection({ dict }: Props) {
  const t = dict.home.contact;
  return (
    <Section id="contact" aria-labelledby="contact-title">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">
            <span className="text-accent">06</span> — {t.label}
          </p>
          <h2 id="contact-title" className="font-serif text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.015em]">
            {t.title}
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ink-soft">{t.body}</p>
          <p className="flex flex-col gap-1 pt-2">
            <span className="text-sm text-muted">{t.or}</span>
            <a href={`mailto:${site.email}`} className="w-fit border-b border-line-strong text-lg break-all hover:border-accent hover:text-accent">
              {site.email}
            </a>
          </p>
        </div>
        <div className="relative lg:col-span-6 lg:col-start-7">
          <ContactForm formId={site.formspreeId} email={site.email} t={dict.form} />
        </div>
      </div>
    </Section>
  );
}
