import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { contactContent } from "@/constants/content";
import { company, location } from "@/config/site";
import { getPublicContactEmail } from "@/config/env";

export function Contact() {
  const email = getPublicContactEmail();

  return (
    <Section id="contacto" tone="cloud" ariaLabelledby="contacto-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contacto-title"
            eyebrow={contactContent.eyebrow}
            title={contactContent.title}
            lead={contactContent.lead}
          />
          <h3 className="mt-10 font-display text-xs font-semibold uppercase tracking-[0.2em] text-blue">
            {contactContent.stepsLabel}
          </h3>
          <ol className="mt-5 space-y-5">
            {contactContent.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue font-display text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-navy">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="mt-10 space-y-4 border-t border-navy/8 pt-8 text-sm">
            <div>
              <dt className="font-display font-semibold text-navy">Operación</dt>
              <dd className="mt-1 text-neutral">{location.country}</dd>
            </div>
            {email ? (
              <div>
                <dt className="font-display font-semibold text-navy">Correo</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${email}`}
                    className="text-blue underline-offset-2 hover:underline"
                  >
                    {email}
                  </a>
                </dd>
              </div>
            ) : null}
            {location.phone ? (
              <div>
                <dt className="font-display font-semibold text-navy">Teléfono</dt>
                <dd className="mt-1 text-neutral">{location.phone}</dd>
              </div>
            ) : null}
            {location.address ? (
              <div>
                <dt className="font-display font-semibold text-navy">Dirección</dt>
                <dd className="mt-1 text-neutral">{location.address}</dd>
              </div>
            ) : null}
          </dl>
          <p className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.2em] text-neutral">
            {company.philosophy}
          </p>
        </div>
        <div className="rounded-3xl border border-navy/8 bg-white p-6 shadow-[0_16px_50px_rgb(7_21_47_/_0.06)] md:p-8 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
