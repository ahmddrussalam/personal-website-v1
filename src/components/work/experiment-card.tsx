import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import type { Experiment } from "@/content/experiments";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

type Props = { item: Experiment; locale: Locale; dict: Dictionary };

export function ExperimentCard({ item, locale, dict }: Props) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface">
      {item.image ? (
        <Image
          src={item.image.src}
          width={item.image.width}
          height={item.image.height}
          alt=""
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/10] w-full border-b border-line object-cover object-top"
        />
      ) : (
        <div aria-hidden="true" className="grid aspect-[16/10] place-items-center border-b border-line font-mono text-sm text-muted">
          {"</>"}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-serif text-2xl">{item.name}</h3>
        <p className="text-sm leading-relaxed text-ink-soft">{pick(item.summary, locale)}</p>
        <p className="font-mono text-xs text-muted">{item.stack.join(" · ")}</p>
        <div className="mt-auto flex flex-wrap gap-x-5">
          {item.links.live ? <ArrowLink href={item.links.live} external>{dict.home.work.live}</ArrowLink> : null}
          {item.links.code ? <ArrowLink href={item.links.code} external>{dict.home.work.code}</ArrowLink> : null}
        </div>
      </div>
    </article>
  );
}
