import { createFileRoute } from "@tanstack/react-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import caregiverImage1 from "@/assets/caregiver1.jpg";
import caregiverImage2 from "@/assets/caregiver2.jpg";

export const Route = createFileRoute("/karriera")({
  component: KarrieraPage,
});

function KarrieraPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* HERO */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          
          <div>
            <h1 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Bëhu Pjesë e Ekipit
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Kujdesi për të moshuarit kërkon njerëz të durueshëm, të përgjegjshëm
              dhe të gatshëm të ndihmojnë në mënyrë të vazhdueshme.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Nëse dëshiron një punë ku ke kontakt të drejtpërdrejtë me njerëzit dhe
              kontribuon çdo ditë, mund të jesh pjesë e ekipit tonë.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src={caregiverImage1}
              alt="Kujdestare duke ndihmuar një të moshuar"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* WHY WORK WITH US */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center">
            <h2 className="font-heading text-2xl tracking-tight text-foreground sm:text-3xl">
              Pse të Punoni me Ne?
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Një ambient i qëndrueshëm, i organizuar dhe me respekt për punën që bëni çdo ditë.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg text-foreground">
                Orar i rregullt
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Planifikim i qartë i turneve dhe rutinës së punës.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg text-foreground">
                Ekip i organizuar
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Punë në bashkëpunim me staf që komunikon qartë dhe mbështet njëri-tjetrin.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-heading text-lg text-foreground">
                Punë afatgjatë
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Pozicion afatgjatë në një mjedis të stabilizuar pune.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* RESPONSIBILITIES */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <img
              src={caregiverImage2}
              alt="Kujdes për të moshuarit"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h2 className="font-heading text-2xl tracking-tight text-foreground sm:text-3xl">
              Çfarë Përfshin Roli?
            </h2>

            <p className="mt-4 text-muted-foreground">
              Detyrat janë të thjeshta por të rëndësishme, dhe fokusohen në kujdesin e përditshëm.
            </p>

            <ul className="mt-6 space-y-4 text-muted-foreground">
              <li>• Ndihmë në aktivitetet bazë të përditshme</li>
              <li>• Kujdes dhe vëmendje ndaj nevojave të klientit</li>
              <li>• Mbajtje e një ambienti të pastër dhe të rregullt</li>
              <li>• Shoqërim dhe komunikim i thjeshtë dhe i respektueshëm</li>
            </ul>
          </div>

        </div>
      </section>

      {/* QUALITIES */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          
          <h2 className="font-heading text-2xl tracking-tight text-foreground sm:text-3xl">
            Çfarë Kërkojmë?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Ne kërkojmë njerëz të përgjegjshëm dhe të qetë që dinë të punojnë me respekt dhe durim.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {[
              "Përgjegjësi",
              "Durim",
              "Empati",
              "Komunikim i qetë",
              "Besueshmëri",
              "Respekt",
            ].map((item) => (
              <div
                key={item}
                className="rounded-full border border-border bg-card px-5 py-3 text-sm text-foreground shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* APPLY */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          
          <h2 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl">
            Dëshiron të Aplikosh?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Na kontakto dhe ne do të të kthejmë përgjigje sapo të kemi një pozicion të përshtatshëm.
          </p>

          <div className="mt-8">
            <a
              href="https://wa.me/355695681206"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Apliko Tani
            </a>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}