import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";
import { checkAdminAuth } from "@/lib/admin-auth";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await checkAdminAuth();
  if (!auth.isAdmin) return auth.error;
  const { id } = await params;
  await db.bannerImage.delete({
    where: { id },
  });

  return NextResponse.json({ success: true });
}
