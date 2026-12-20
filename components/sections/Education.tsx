"use client";

import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center">
        <Reveal>
          <Badge className="!border-electric-blue/20 !bg-ice-blue !text-electric-blue">
            LEARN · DEVELOP · EXCEL
          </Badge>
        </Reveal>
        <SplitHeading className="font-display text-3xl font-bold tracking-tight text-royal-navy sm:text-4xl">
          Education That Shapes Excellence
        </SplitHeading>
        <Reveal delay={0.1}>
          <p className="text-sm leading-relaxed text-text-subtle sm:text-base">
            Abtc&apos; main agenda is to provide a sound education of a very high standard,
            providing an excellent training, which creates consistently competent and well-rounded,
            skilled therapists. Our courses are developed by our education Committee who are
            CIDESCO diploma holders.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="text-xs leading-relaxed text-text-subtle/80 sm:text-sm">
            The beauty therapy industry is a thriving and expanding vocation. The job satisfaction
            and the increasing self-esteem you experience show one&apos;s confidence and expertise,
            an asset to both you &amp; your client.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
