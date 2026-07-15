import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { NextResponse } from "next/server";

export async function checkAdminAuth() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return {
      isAdmin: false,
      error: new NextResponse(
        JSON.stringify({
          error: "Unauthorized - Admin access required",
        }),
        { status: 403, headers: { "Content-Type": "application/json" } },
      ),
    };
  }

  return {
    isAdmin: true,
    session,
  };
}
