import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-accent-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold">Duart e Ngrohta</h3>
            <p className="mt-3 text-sm leading-relaxed text-background/70">
              Kujdes profesional për të moshuarit, i udhëhequr nga zemra.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-background/50">
              Kontakt
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-background/80">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="shrink-0" />
                Tiranë, Sauk
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                +355 69 568 1206
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                duartengrohta@gmail.com
              </li>
            </ul>
          </div>

          {/* Mini map placeholder */}
          <div className="mt-4 overflow-hidden rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2997.1456778718693!2d19.834730676055475!3d41.30569437131031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDHCsDE4JzIwLjUiTiAxOcKwNTAnMTQuMyJF!5e0!3m2!1sen!2s!4v1778881848075!5m2!1sen!2s"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-40 w-full border-0"
            />
          </div>

        </div>

        <div className="mt-10 border-t border-background/10 pt-6 text-center text-xs text-background/40">
          © {new Date().getFullYear()} Duart e Ngrohta. Të gjitha të drejtat të rezervuara.
        </div>
      </div>
    </footer>
  );
}
