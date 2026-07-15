import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, message, rating, productId } = body;

    if (!name || !message || rating === undefined || !productId) {
      return NextResponse.json(
        { error: "Name, message, rating, and product ID are required" },
        { status: 400 },
      );
    }

    const review = await db.review.create({
      data: {
        name,
        comment: message,
        rating,
        productId,
      },
      include: { product: true },
    });

    return NextResponse.json(review, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to create Review" },
      { status: 500 },
    );
  }
}
