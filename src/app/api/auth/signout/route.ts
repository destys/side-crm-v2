import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  const supabase = await createClient();
  await supabase.auth.signOut();
  return res; // куки очистятся
}