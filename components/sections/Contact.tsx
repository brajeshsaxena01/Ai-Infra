import { ButtonLink, newTab } from "@/components/ui/ButtonLink";
import { ContactForm } from "@/components/ui/ContactForm";
import { profile } from "@/data/profile";

const links = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "LeetCode", href: profile.links.leetcode },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line pt-24 md:pt-36">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="kicker flex items-center gap-3 text-muted">
              <span className="text-mint">10</span>
              <span aria-hidden className="h-px w-8 bg-line" />
              Contact
            </p>
            <h2 id="contact-title" className="mt-5 font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[1] [&_em]:text-mint">
              Have a model to <em>put in production?</em>
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              I am based in {profile.location} and available to relocate and join immediately. The quickest way to reach me is email.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-block break-all font-serif text-3xl underline decoration-mint/50 decoration-1 underline-offset-8 transition-colors hover:text-mint md:text-4xl"
            >
              {profile.email}
            </a>
            <p className="mt-4">
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="inline-block font-serif text-2xl underline decoration-mint/50 decoration-1 underline-offset-8 transition-colors hover:text-mint md:text-3xl"
              >
                {profile.phone}
              </a>
            </p>
            <div className="mt-9">
              <ButtonLink href={profile.resume} download>
                Download resume
              </ButtonLink>
            </div>
          </div>
          <ContactForm />
        </div>
        <footer className="mt-28 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line py-8 text-sm text-muted">
          <p>
            {profile.name} · <span className="font-mono text-xs">built with Next.js and three.js</span>
          </p>
          <ul className="flex gap-6">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} {...newTab(href)} className="block py-2 underline-offset-4 hover:text-ink hover:underline">
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
}
