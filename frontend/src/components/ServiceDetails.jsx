import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedPage from "./AnimatedPage";

export default function ServiceDetails({
  eyebrow,
  title,
  description,
  services,
}) {
  return (
    <AnimatedPage>
      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 leading-relaxed sm:px-6 sm:py-14 lg:px-8">
        <header className="mx-auto max-w-3xl space-y-4 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
            {eyebrow}
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {title}
          </h1>
          <p className="text-lg text-slate-600">{description}</p>
        </header>

        <section aria-labelledby="service-offerings" className="space-y-5">
          <h2
            id="service-offerings"
            className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            How We Can Help
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {services.map(({ title: itemTitle, description: itemDescription }) => (
              <article
                key={itemTitle}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7"
              >
                <h3 className="font-semibold text-slate-950">{itemTitle}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {itemDescription}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-slate-950 px-6 py-10 text-center text-white sm:px-10">
          <CheckCircle2
            aria-hidden="true"
            className="mx-auto mb-4 h-8 w-8 text-cyan-300"
          />
          <h2 className="text-2xl font-semibold">
            Let’s find the right support for your business.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Tell us what you need, and our team will be happy to discuss how we
            can help.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Contact us <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </section>
      </main>
    </AnimatedPage>
  );
}
