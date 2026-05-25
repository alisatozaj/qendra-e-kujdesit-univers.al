import { HeartHandshake, Shield, Clock3, MessageCircleHeart } from "lucide-react";

const reasons = [
  {
    icon: HeartHandshake,
    title: "Kujdes i Përkushtuar",
    description:
      "Çdo i moshuar trajtohet me dashuri, respekt dhe përkushtim të veçantë çdo ditë.",
  },
  {
    icon: Shield,
    title: "Ambient i Sigurt",
    description:
      "Sigurojmë një ambient të qetë dhe të mbrojtur ku familjarët ndihen të sigurt.",
  },
  {
    icon: Clock3,
    title: "Mbështetje 24/7",
    description:
      "Stafi ynë është gjithmonë i gatshëm për të ndihmuar në çdo moment të ditës.",
  },
  {
    icon: MessageCircleHeart,
    title: "Komunikim me Familjen",
    description:
      "Mbajmë kontakte të vazhdueshme me familjarët për transparencë dhe besim maksimal.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-2xl tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Pse Familjet Na Zgjedhin
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Kujdes profesional dhe mbështetje emocionale për të krijuar një ambient të ngrohtë dhe të sigurt.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-primary/30 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <reason.icon size={24} />
              </div>

              <h3 className="font-heading text-lg text-card-foreground">
                {reason.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}