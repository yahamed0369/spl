import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";

export async function GET() {
  const images = await db.bannerImage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(images);
}

export async function POST(req: Request) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;
  const { image, device } = await req.json();
  if (!image || !device) {
    return NextResponse.json(
      { error: "Image URL and device are required" },
      { status: 400 },
    );
  }
  const res = await db.bannerImage.create({
    data: { image, device },
  });

  return NextResponse.json(res);
}
