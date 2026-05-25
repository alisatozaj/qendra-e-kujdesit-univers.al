import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { Star, ChevronRight } from "lucide-react";
import heroImage from "@/assets/hero-caregiver.jpg";

const step1Options = [
  "Për një prind",
  "Për bashkëshortin/en",
  "Për veten",
  "Për dikë tjetër",
];

const step2Options = [
  "Ndihmë në lëvizje",
  "Detyra të përditshme",
  "Kujdes për kujtesën (demenca)",
  "Tjetër",
];

export default function HeroSection() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    relation: "",
    need: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    consent: false,
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const validateForm = () => {
    const newErrors = {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    };

    const nameRegex = /^[A-Za-zÀ-ÿ\s]{3,}$/;
    const phoneRegex = /^[0-9]{6,15}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;

    if (!nameRegex.test(formData.firstName)) {
      newErrors.firstName =
        "Emri duhet të ketë të paktën 3 shkronja.";
      valid = false;
    }

    if (!nameRegex.test(formData.lastName)) {
      newErrors.lastName =
        "Mbiemri duhet të ketë të paktën 3 shkronja.";
      valid = false;
    }

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Email nuk është i vlefshëm.";
      valid = false;
    }

    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone =
        "Numri duhet të përmbajë vetëm shifra.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  if (submitted) {
    return (
      <section className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="max-w-xl text-center animate-in fade-in duration-500">

          {/* CHECK ICON */}
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-10 w-10 text-green-600 animate-in zoom-in duration-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h2 className="text-3xl font-heading text-foreground">
            Kërkesa juaj u dërgua me sukses.
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Një anëtar i ekipit do t’ju kontaktojë së shpejti.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Planet tona të kujdesit janë krijuar për të garantuar
            rehati, siguri dhe mbështetje për të dashurit tuaj.
            Nëse nevojat ndryshojnë me kalimin e kohës,
            kujdesi mund të përshtatet në çdo moment.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">

        {/* LEFT */}
        <div className="max-w-xl">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl">
            Kujdes profesional për të moshuarit
          </h1>

          <p className="mt-4 text-muted-foreground">
            Ndihmojmë të dashurit tuaj të jetojnë
            të sigurt dhe me dinjitet.
          </p>

          {/* STEP SECTION */}
          <div className="mt-8">

            {/* PROGRESS */}
            <div className="flex gap-1.5 mb-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full ${
                    i <= step ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            {/* STEP 1 */}
            {step === 1 && (
              <>
                <p className="font-semibold">
                  Për kë po kërkoni shërbim?
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {step1Options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setFormData({
                          ...formData,
                          relation: opt,
                        });
                        setStep(2);
                      }}
                      className="border rounded-lg p-3 flex justify-between hover:border-primary/40 transition"
                    >
                      {opt}
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <>
                <p className="font-semibold">
                  Çfarë ndihme nevojitet?
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {step2Options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setFormData({
                          ...formData,
                          need: opt,
                        });
                        setStep(3);
                      }}
                      className="border rounded-lg p-3 flex justify-between hover:border-primary/40 transition"
                    >
                      {opt}
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setStep(1)}
                  className="mt-3 text-sm underline"
                >
                  ← Kthehu
                </button>
              </>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <>
                <p className="font-semibold mt-2">
                  Na lini kontaktin dhe ne do t’ju kontaktojmë.
                </p>

                <div className="mt-3 space-y-3">

                  {/* FIRST NAME */}
                  <div>
                    <input
                      className="w-full border rounded-lg p-2"
                      placeholder="Emri"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          firstName: e.target.value,
                        })
                      }
                    />

                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  {/* LAST NAME */}
                  <div>
                    <input
                      className="w-full border rounded-lg p-2"
                      placeholder="Mbiemri"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          lastName: e.target.value,
                        })
                      }
                    />

                    {errors.lastName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.lastName}
                      </p>
                    )}
                  </div>

                  {/* EMAIL */}
                  <div>
                    <input
                      className="w-full border rounded-lg p-2"
                      placeholder="Email"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                    />

                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* PHONE */}
                  <div>
                    <input
                      className="w-full border rounded-lg p-2"
                      placeholder="Numri i telefonit"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value,
                        })
                      }
                    />

                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* CHECKBOX */}
                  <label className="text-xs flex gap-2 text-muted-foreground">
                    <input
                      type="checkbox"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          consent: e.target.checked,
                        })
                      }
                    />

                    Pranoj të kontaktohem.
                  </label>

                  {/* SUBMIT */}
                  <button
                    className="w-full rounded-lg bg-primary text-white py-2 hover:opacity-90 transition"
                    onClick={async () => {
                      if (!validateForm()) return;

                      try {
                        const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-lead-email`, {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                          },
                          body: JSON.stringify({
                            firstName: formData.firstName,
                            lastName: formData.lastName,
                            email: formData.email,
                            phone: formData.phone,
                            relation: formData.relation,
                            need: formData.need,
                          }),
                        });

                        if (response.ok) {
                          setSubmitted(true);
                        } else {
                          console.error('Failed to send lead:', await response.text());
                        }
                      } catch (error) {
                        console.error('Error sending lead:', error);
                      }
                    }}
                  >
                    Dërgo kërkesën
                  </button>

                  <button
                    onClick={() => setStep(2)}
                    className="text-sm underline"
                  >
                    ← Kthehu
                  </button>

                </div>
              </>
            )}

          </div>

          {/* TRUST */}
          <div className="mt-6 flex gap-2 text-sm text-muted-foreground">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={16}
                fill="currentColor"
              />
            ))}

            <span>
              4.8 yje nga familjet
            </span>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <img
          src={heroImage}
          className="rounded-2xl shadow-xl"
          alt="Kujdes për të moshuarit"
        />

      </div>
    </section>
  );
}