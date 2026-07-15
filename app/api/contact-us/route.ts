import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message, subject } = body;

    if (!name || !email || !message || !subject) {
      return NextResponse.json(
        { error: "Name, email, message, and subject are required." },
        { status: 400 },
      );
    }

    const newContactMessage = await db.contactMessage.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    });

    return NextResponse.json(newContactMessage, { status: 201 });
  } catch (error) {
    console.error("CONTACT_US_POST_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
