import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    let payload: unknown;

    try {
      payload = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Please submit a valid message." },
        { status: 400 }
      );
    }

    if (typeof payload !== "object" || payload === null) {
      return NextResponse.json(
        { success: false, error: "Please submit a valid message." },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = payload as Record<string, unknown>;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields (Name, Email, Message)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const normalizedEmail = email.trim();
    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (name.length > 120 || normalizedEmail.length > 254 || message.length > 10000) {
      return NextResponse.json(
        { success: false, error: "One or more fields exceed the allowed length." },
        { status: 400 }
      );
    }

    const normalizedSubject = typeof subject === "string" ? subject.trim().slice(0, 200) : "";

    // Forward to FormSubmit.co endpoint for protappaul404@gmail.com
    const destinationEmail = "protappaul404@gmail.com";

    const response = await fetch(`https://formsubmit.co/ajax/${destinationEmail}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: name.trim(),
        email: normalizedEmail,
        _replyto: normalizedEmail,
        _subject: `Portfolio Message from ${name.trim()}${normalizedSubject ? `: ${normalizedSubject}` : ""}`,
        subject: normalizedSubject || "Portfolio Contact Inquiry",
        message: message.trim(),
        _template: "table",
        _captcha: "false",
      }),
    });

    const data = await response.json();

    if (response.ok && (data.success === true || data.success === "true")) {
      return NextResponse.json({
        success: true,
        message: "Your message was sent successfully.",
      });
    } else {
      console.error("FormSubmit response error:", data);
      return NextResponse.json(
        {
          success: false,
          error: data.message || "Failed to deliver email through gateway.",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Contact API route exception:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Server error occurred while transmitting your message.",
      },
      { status: 500 }
    );
  }
}

