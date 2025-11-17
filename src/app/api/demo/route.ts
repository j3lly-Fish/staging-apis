import { NextRequest, NextResponse } from "next/server";
import { demoFormSchema } from "@/lib/schemas/demo-form";

// Simple in-memory rate limiting (in production, use Redis or similar)
const submissions = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const hourAgo = now - 3600000; // 1 hour ago

  if (!submissions.has(ip)) {
    submissions.set(ip, [now]);
    return true;
  }

  const ipSubmissions = submissions.get(ip)!;
  const recentSubmissions = ipSubmissions.filter((time) => time > hourAgo);

  if (recentSubmissions.length >= 3) {
    return false;
  }

  recentSubmissions.push(now);
  submissions.set(ip, recentSubmissions);
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Get IP for rate limiting
    const ip = request.headers.get("x-forwarded-for") || "unknown";

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = demoFormSchema.parse(body);

    // TODO: Send email notification using email service
    // For now, log to console
    console.log("Demo form submission:", validatedData);

    // In production, integrate with email service:
    // const emailService = process.env.EMAIL_SERVICE_API_KEY;
    // await sendEmail({
    //   to: process.env.EMAIL_RECIPIENT,
    //   subject: 'New Demo Request',
    //   body: JSON.stringify(validatedData, null, 2)
    // });

    return NextResponse.json(
      { success: true, message: "Demo request submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
