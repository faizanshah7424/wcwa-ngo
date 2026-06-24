import { NextResponse } from "next/server";
import { client } from "@/sanity/lib/client";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await client.fetch(`
      *[_type == "donation"] | order(createdAt desc)
    `);

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch" },
      { status: 500 }
    );
  }
}