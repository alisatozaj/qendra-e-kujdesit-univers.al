import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();

    console.log("Incoming lead:", body);

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      },
      body: JSON.stringify({
        from: "Duart e Ngrohta <contact@duartengrohta.com>",
        to: ["unix.ncyt@gmail.com"],
        subject: "Kërkesë e re nga website",
        html: `
          <h2>Kërkesë e re</h2>
          <p><strong>Emri:</strong> ${body.firstName}</p>
          <p><strong>Mbiemri:</strong> ${body.lastName}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Telefon:</strong> ${body.phone}</p>
          <p><strong>Për kë:</strong> ${body.relation}</p>
          <p><strong>Ndihma:</strong> ${body.need}</p>
        `,
      }),
    });

    const data = await response.json();

    console.log("Resend response:", data);

    return new Response(JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
      status: 200,
    });
  } catch (err) {
    console.error("Function error:", err);

    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  }
});
