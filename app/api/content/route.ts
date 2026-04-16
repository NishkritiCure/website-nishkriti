import { NextResponse } from "next/server";
import { readContent, writeContent } from "@/lib/content";
import { revalidatePath } from "next/cache";

export async function GET() {
  const content = await readContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    await writeContent(body);

    // Bust cache for all pages
    revalidatePath("/", "layout");

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}
