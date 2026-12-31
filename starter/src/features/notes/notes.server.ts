import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

export const notes = z.array(
  z.object({
    id: z.number().int(),
    title: z.string().trim().min(1),
    body: z.string(),
  }),
);

export async function readNotes(
  env: Record<string, string | undefined> = process.env,
) {
  const { SUPABASE_URL: url, SUPABASE_ANON_KEY: key } = env;
  if (url === undefined && key === undefined)
    return notes.parse([
      {
        id: 2,
        title: "A quiet start",
        body: "This page arrives as HTML, ready to read before JavaScript loads.",
      },
      {
        id: 1,
        title: "From sample to live data",
        body: "Connect Supabase to replace these two entries with published notes.",
      },
    ]);
  if (!url || !key) throw new Error("Incomplete Supabase configuration");
  const db = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  const { data, error } = await db
    .from("starter_notes")
    .select("id,title,body")
    .eq("published", true)
    .order("id", { ascending: false })
    .limit(25);
  if (error) throw new Error("Unable to load notes");
  return notes.parse(data);
}
