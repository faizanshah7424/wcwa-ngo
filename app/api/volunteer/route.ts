import { NextResponse } from "next/server";
import { writeClient } from "@/sanity/lib/write-client";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      city,
      interest,
      availability,
      motivation,
    } = body;

    // simple validation
    if (!fullName || !email || !phone || !motivation) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const result = await writeClient.create({
      _type: "volunteer",

      fullName,
      email,
      phone,
      city: city || "",
      interest: interest || "",
      availability: availability || "",
      message: motivation, // FIXED mapping

      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      id: result._id,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}