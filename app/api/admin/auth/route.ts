import { NextRequest, NextResponse } from "next/server";
import {
  getAdminPassword,
  adminCookieOptions,
  clearAdminCookieOptions,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const { password, action } = await req.json();

    if (action === "logout") {
      const res = NextResponse.json({ success: true });
      const opts = clearAdminCookieOptions();
      res.cookies.set(opts.name, opts.value, opts);
      return res;
    }

    if (password === getAdminPassword()) {
      const res = NextResponse.json({ success: true });
      const opts = adminCookieOptions();
      res.cookies.set(opts.name, opts.value, opts);
      return res;
    }

    return NextResponse.json({ error: "رمز عبور اشتباه است" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "خطا" }, { status: 500 });
  }
}
