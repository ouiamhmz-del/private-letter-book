import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  try {
    const { password } = await req.json();
    const expected = Deno.env.get("READER_PASSWORD");
    if (!expected || typeof password !== "string" || password.length > 200 || password.trim() !== expected.trim()) {
      return new Response(JSON.stringify({ error: "Incorrect password." }), { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")!)["default"],
      { auth: { persistSession: false } }
    );
    const { data, error } = await supabase.from("book_content").select("pages").eq("id", 1).single();
    if (error) throw error;
    return new Response(JSON.stringify({ pages: data.pages }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json", ...corsHeaders } });
} catch (error) {
  console.error("BOOK ERROR:", error);

  return new Response(
    JSON.stringify({
      error: String(error)
    }),
    {
      status: 500,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json"
      }
    }
  );
}
  );
}
});
