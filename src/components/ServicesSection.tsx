import { HeartPulse, Users, ShieldCheck } from "lucide-react";

const services = [
  {
    icon: HeartPulse,
    title: "Përkujdesje e Plotë",
    description:
      "Stafi ynë ofron mbështetje të vazhdueshme në çdo aktivitet të ditës, duke garantuar mirëqenie, siguri dhe një jetesë komode për çdo banor.",
  },
  {
    icon: Users,
    title: "Socializim dhe Aktivitete",
    description:
      "Organizojmë aktivitete të përditshme sociale, artistike dhe fizike që mbajnë shpirtin gjallë dhe mendjen aktive.",
  },
  {
    icon: ShieldCheck,
    title: "Asistencë 24/7",
    description:
      "Stafi ynë është i disponueshëm 24 orë në ditë, 7 ditë në javë, për të siguruar rehati dhe siguri maksimale.",
  },
];

export default function ServicesSection() {
  return (
    <section id="sherbimet" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-2xl tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Shërbimet Tona
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Ofrojmë një gamë të gjerë shërbimesh për të garantuar mirëqenien e të moshuarve.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-xl border border-border bg-card p-8 shadow-sm transition hover:shadow-md hover:border-primary/30"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon size={24} />
              </div>
              <h3 className="font-heading text-lg text-card-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
