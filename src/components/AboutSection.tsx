import socialImage from "@/assets/services-social.jpg";

export default function AboutSection() {
  return (
    <section id="rreth-nesh" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src={socialImage}
            alt="Të moshuar duke bërë aktivitete së bashku"
            width={640}
            height={512}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="max-w-lg">
          <h2 className="font-heading text-2xl tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Rreth Nesh
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Duart e Ngrohta</strong> u themelua me misionin për
            t'u ofruar të moshuarve një shtëpi të dytë ku ndihen të dashur, të respektuar dhe të
            sigurt. Ne besojmë se çdo person meriton kujdes cilësor, pavarësisht moshës.
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Stafi ynë i kualifikuar punon me dashuri dhe profesionalizëm, duke krijuar një ambient
            familjar ku secili banor trajtohet me dinjitet dhe vëmendje të veçantë.
          </p>
        </div>
      </div>
    </section>
  );
}
