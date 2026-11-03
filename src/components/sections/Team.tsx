import Image from "next/image";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "@/constants/team";

export function Team() {
  return (
    <Section id="equipo" tone="navy" ariaLabelledby="equipo-title">
      <SectionHeading
        id="equipo-title"
        eyebrow="Nuestro equipo"
        title="Las personas detrás de OCPX"
        lead="Unimos desarrollo, infraestructura y visión comercial para dar vida a tus proyectos."
        align="center"
        tone="dark"
      />
      <ul className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
        {team.map((member) => (
          <li
            key={member.name}
            className="last:lg:col-span-2 last:lg:mx-auto last:lg:w-[calc(50%-0.75rem)]"
          >
            <article className="group flex h-full flex-col items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-center transition-colors duration-200 hover:border-cyan/40 hover:bg-white/[0.045] sm:flex-row sm:text-left lg:p-7">
              <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border border-cyan/35 bg-linear-to-br from-blue/30 via-navy to-cyan/20 ring-4 ring-blue/10 transition-shadow duration-200 group-hover:ring-cyan/15 sm:h-40 sm:w-40">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={`Retrato de ${member.name}`}
                    fill
                    sizes="(min-width: 640px) 160px, 144px"
                    className="object-cover"
                  />
                ) : (
                  <div aria-hidden="true" className="relative flex h-full items-center justify-center">
                    <span className="absolute inset-3 rounded-full border border-white/10" />
                    <span className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      {member.initials}
                    </span>
                    <span className="absolute bottom-5 font-display text-[9px] font-semibold tracking-[0.3em] text-cyan">
                      OCPX
                    </span>
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-cyan">{member.role}</p>
                {member.specialties.length > 0 ? (
                  <ul className="mt-4 space-y-2 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/70">
                    {member.specialties.map((specialty) => (
                      <li key={specialty}>{specialty}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
