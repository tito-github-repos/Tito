import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  sendContactAcknowledgement,
  sendAdminNotification,
} from "@/lib/email";

/** Same rules as the contact form: simple email shape, international phone. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const PHONE_PATTERN = /^\+?[1-9]\d{6,14}$/;

/** Removes spaces, dashes and brackets so "+91 98765-43210" becomes "+919876543210". */
const normalizePhone = (value: string) => value.replace(/[\s\-()]/g, "");

/** Verifies the Turnstile token with Cloudflare's siteverify endpoint. */
async function verifyTurnstile(token: string, ip: string | null) {
  const formData = new URLSearchParams();
  formData.append("secret", process.env.TURNSTILE_SECRET_KEY!);
  formData.append("response", token);
  if (ip) formData.append("remoteip", ip);

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: formData,
    },
  );

  const data = await res.json();
  return data.success === true;
}

/** Minimal HTML escape — enough to stop stored XSS from free-text input. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, mobile, note, honeypot, turnstileToken } = body;

    // 1. Honeypot check — real users never fill this field.
    //    Respond with a fake success so bots don't learn to skip it.
    if (honeypot) {
      return NextResponse.json(
        {
          success: true,
          message: "Your enquiry has been submitted successfully.",
        },
        { status: 200 },
      );
    }

    // 2. Required fields (and make sure they are text)
    if (
      !name ||
      !email ||
      !mobile ||
      !note ||
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof mobile !== "string" ||
      typeof note !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required.",
        },
        { status: 400 },
      );
    }

    // 3. Format checks on the server (never trust the browser's validation)
    const sanitizedEmail = email.trim().toLowerCase();
    const sanitizedMobile = normalizePhone(mobile.trim());

    if (!EMAIL_PATTERN.test(sanitizedEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid email address.",
        },
        { status: 400 },
      );
    }

    if (!PHONE_PATTERN.test(sanitizedMobile)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid phone number, e.g. +91 98765 43210.",
        },
        { status: 400 },
      );
    }

    // 4. Turnstile verification (never trust the client on this)
    if (!turnstileToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Verification token missing.",
        },
        { status: 400 },
      );
    }

    const ip = req.headers.get("x-forwarded-for");
    const isHuman = await verifyTurnstile(turnstileToken, ip);

    if (!isHuman) {
      return NextResponse.json(
        {
          success: false,
          message: "Verification failed. Please try again.",
        },
        { status: 403 },
      );
    }

    // 5. Sanitize input before persisting.
    //    `note` is free text, so it gets HTML-escaped too, in case it's ever
    //    rendered as HTML later (admin dashboard, email template, etc).
    const sanitizedName = name.trim();
    const sanitizedNote = escapeHtml(note.trim());

    // Save enquiry
    const enquiry = await prisma.contactEnquiry.create({
      data: {
        name: sanitizedName,
        email: sanitizedEmail,
        mobile: sanitizedMobile,
        note: sanitizedNote,
      },
    });

    // Send emails (Don't fail API if email sending fails)
    try {
      await Promise.all([
        sendContactAcknowledgement({
          name: enquiry.name,
          email: enquiry.email,
        }),

        sendAdminNotification({
          name: enquiry.name,
          email: enquiry.email,
          mobile: enquiry.mobile,
          note: enquiry.note,
        }),
      ]);
    } catch (emailError) {
      console.error(
        "Email Sending Error:",
        JSON.stringify(emailError, null, 2),
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully.",
        data: enquiry,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Enquiry API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 },
    );
  }
}