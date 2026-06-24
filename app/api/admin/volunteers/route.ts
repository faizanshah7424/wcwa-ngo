import { NextResponse } from "next/server";
import { client } from "@/sanity/lib/client";

export const dynamic = "force-dynamic";

// GET all volunteers (Admin dashboard)
export async function GET() {
  try {
    const query = `
      *[_type == "volunteer"] | order(createdAt desc) {
        _id,
        fullName,
        email,
        phone,
        city,
        interest,
        message,
        createdAt
      }
    `;

    const volunteers = await client.fetch(query);

    return NextResponse.json(
      {
        success: true,
        count: volunteers.length,
        data: volunteers,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Admin API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch volunteers",
      },
      { status: 500 }
    );
  }
}