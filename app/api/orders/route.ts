import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 },
      );
    }

    const updatedOrder = await db.order.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(updatedOrder);
  } catch (error) {
    console.error("ORDER_STATUS_PATCH_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 },
      );
    }

    await db.order.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("ORDER_DELETE_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// GET /api/orders
export async function GET() {
  try {
    const orders = await db.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        items: true,
      },
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error("ORDERS_GET_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// post /api/orders
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      items,
      totalAmount,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerZipCode,
    } = body;
    if (
      !items ||
      !Array.isArray(items) ||
      totalAmount === undefined ||
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !customerAddress ||
      !customerZipCode
    ) {
      return NextResponse.json(
        { error: "Items, total, and customer information are required" },
        { status: 400 },
      );
    }
    const total = Number(totalAmount);

    // before i place order i need to check if the products are in stock and if the price is correct
    for (const item of items) {
      const product = await db.product.findUnique({
        where: { id: item.productId || item.id }, // Fallback to 'id' if frontend uses 'id' instead of 'productId'
      });
      if (!product) {
        return NextResponse.json(
          { error: `Product with ID ${item.productId || item.id} not found` },
          { status: 404 },
        );
      } else if (product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Product ${product.name} is out of stock` },
          { status: 400 },
        );
      } else if (Number(product.price) !== Number(item.price)) {
        return NextResponse.json(
          {
            error: `Price for product ${product.name} has changed. Please refresh and try again.`,
          },
          { status: 400 },
        );
      } else {
        // If everything is fine, we can optionally decrease the stock here or handle it in a background job after order creation
        await db.product.update({
          where: { id: product.id },
          data: { stock: product.stock - item.quantity },
        });
      }
    }

    const newOrder = await db.order.create({
      data: {
        items: {
          create: body.items.map((item: any) => ({
            productId: item.productId || item.id, // Fallback to 'id' if frontend uses 'id' instead of 'productId'
            name: item.name,
            price: Number(item.price), // Ensure this is saved as a Float
            quantity: Number(item.quantity), // Ensure this is saved as an Int
          })),
        },
        totalAmount: total,
        customerName,
        customerEmail,
        customerPhone,
        customerAddress,
        customerZipCode,
        status: "PENDING",
      },
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error("ORDERS_POST_ERROR", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
