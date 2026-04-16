import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete("nishkriti-admin");
  return NextResponse.json({ success: true });
}
