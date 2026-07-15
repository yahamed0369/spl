import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }
    const existingSubscriber = await db.mailingListSubscriber.findUnique({
      where: { email },
    });
    if (existingSubscriber) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 400 },
      );
    }
    await db.mailingListSubscriber.create({ data: { email } });
    return NextResponse.json({ message: "Subscribed successfully" });
  } catch (error) {
    console.error("MAILING_LIST_POST_ERROR", error);
    return NextResponse.json(
      { error: "Failed to subscribe to mailing list" },
      { status: 500 },
    );
  }
}
