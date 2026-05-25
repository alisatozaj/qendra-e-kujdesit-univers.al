export default function CTASection() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl">
          Keni nevojë për ndihmë?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Na kontaktoni për të diskutuar nevojat e familjarit tuaj dhe për të gjetur kujdesin e duhur.
        </p>

        <div className="mt-8">
          <a
            href="https://wa.me/355695681206"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            Kontaktoni Tani
          </a>
        </div>
      </div>
    </section>
  );
}