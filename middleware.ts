import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function middleware(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    // 1. Si NO hay sesión, mandar a login.
    if (!session) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // 2. ELIMINAMOS EL BLOQUEO DE ROL.
    // Ya no verificamos si es ADMIN aquí. Si tiene sesión, entra.
    
    return NextResponse.next();
}

export const config = {
  runtime: "nodejs", 
  matcher: [
    // Permitimos la raíz (Landing) y protegemos el resto
    "/((?!api|_next/static|_next/image|favicon.ico|login|signup|$).*)",
  ],
};