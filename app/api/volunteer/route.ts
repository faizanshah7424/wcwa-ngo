import { NextResponse } from "next/server";
import { writeClient } from "@/sanity/lib/write-client";

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      city,
      interest,
      availability,
      message,
    } = body;

    // Basic validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !city ||
      !interest ||
      !availability ||
      !message
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Please fill all required fields",
        },
        { status: 400 }
      );
    }

    // Save to Sanity
    const result =
      await writeClient.create({
        _type: "volunteer",

        fullName,
        email,
        phone,
        city,
        interest,
        availability,
        message,

        submittedAt:
          new Date().toISOString(),
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Volunteer application submitted successfully",
        id: result._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Volunteer API Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}