// send images
import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
export async function GET() {
  const images = await db.bannerImage.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(images);
}
