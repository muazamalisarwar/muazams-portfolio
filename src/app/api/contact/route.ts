import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Please check your message and try again." },
      { status: 400 },
    );
  }
  const { name, email, message } = body || {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !message.trim() ||
    name.length > 100 ||
    email.length > 254 ||
    message.length > 5000 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json(
      {
        error:
          "Please enter your name, a valid email, and a message of up to 5,000 characters.",
      },
      { status: 400 },
    );
  }
  if (!process.env.RESEND_API_KEY)
    return NextResponse.json(
      {
        error:
          "The contact form is temporarily unavailable. Please email muazamalisarwarofficial@gmail.com directly.",
      },
      { status: 503 },
    );
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ||
        "Contact Form <onboarding@resend.dev>",
      to: "muazamalisarwarofficial@gmail.com",
      subject: `Portfolio message from ${name.trim().replace(/[\r\n]/g, " ")}`,
      replyTo: email.trim(),
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    });
    if (error) throw new Error("Email provider unavailable");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "Your message could not be sent. Please try again or email Muazam directly.",
      },
      { status: 502 },
    );
  }
}
