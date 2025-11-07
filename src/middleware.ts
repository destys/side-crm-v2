import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intl = createIntlMiddleware(routing);

const PUBLIC_ROUTES = ["/login", "/signup"];
const AUTH_REDIRECT = "/";
const GUEST_REDIRECT = "/login";

export async function middleware(req: NextRequest) {
  // 1️⃣ next-intl обрабатываем первым
  const res = intl(req);

  // 2️⃣ Инициализация Supabase с cookie-интеграцией
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              res.cookies.set(name, value, options);
            });
          } catch {
            // игнорируем ошибки в middleware при установке cookie
          }
        },
      },
    }
  );

  // 3️⃣ Проверяем текущего пользователя
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuth = !!user;
  const { pathname } = req.nextUrl;

  const isPublic = PUBLIC_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.endsWith(`/ru${route}`) ||
      pathname.endsWith(`/en${route}`)
  );

  // 4️⃣ Неавторизован → редирект на /login
  if (!isAuth && !isPublic) {
    const url = req.nextUrl.clone();
    url.pathname = GUEST_REDIRECT;
    return NextResponse.redirect(url);
  }

  // 5️⃣ Авторизован и пытается открыть /login или /signup → редирект на /
  if (isAuth && isPublic) {
    const url = req.nextUrl.clone();
    url.pathname = AUTH_REDIRECT;
    return NextResponse.redirect(url);
  }

  // 6️⃣ Возвращаем ответ (включая обновлённые cookie)
  return res;
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};