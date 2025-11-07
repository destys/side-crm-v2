import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const res = NextResponse.json({ ok: true });

  // Дожидаемся клиента
  const supabase = await createClient();

  const { access_token, refresh_token } = await request.json();

  const { error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });

  if (error) {
    return NextResponse.json(
      { ok: false, error: error.message },
      { status: 400 }
    );
  }

  return res; // set-cookie уедет в ответе
}