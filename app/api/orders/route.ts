import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";
import { z } from "zod";

const orderSchema = z.object({
  customerName: z.string().min(2, "نام الزامی است"),
  customerPhone: z.string().min(10, "شماره موبایل معتبر وارد کنید"),
  customerEmail: z.string().email().optional().or(z.literal("")),
  province: z.string().min(1, "استان الزامی است"),
  city: z.string().min(1, "شهر الزامی است"),
  address: z.string().min(5, "آدرس کامل وارد کنید"),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  shippingCost: z.number().int().min(0).default(0),
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().int().min(1),
      })
    )
    .min(1, "سبد خرید خالی است"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = orderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "اطلاعات نامعتبر", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const productIds = data.items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, isActive: true },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json(
        { error: "یک یا چند محصول یافت نشد یا غیرفعال است" },
        { status: 400 }
      );
    }

    const productMap = new Map(products.map((p) => [p.id, p]));
    let subtotal = 0;
    const orderItemsData: {
      productId: string;
      name: string;
      price: number;
      quantity: number;
      image: string | null;
    }[] = [];

    for (const item of data.items) {
      const product = productMap.get(item.productId)!;
      if (product.stock < item.quantity) {
        return NextResponse.json(
          {
            error: `موجودی «${product.name}» کافی نیست (موجود: ${product.stock})`,
          },
          { status: 400 }
        );
      }
      subtotal += product.price * item.quantity;
      orderItemsData.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        image: product.images?.[0] || null,
      });
    }

    const shippingCost = data.shippingCost || 0;
    const totalAmount = subtotal + shippingCost;
    const orderNumber = generateOrderNumber();

    const order = await prisma.$transaction(async (tx) => {
      for (const item of data.items) {
        const updated = await tx.product.updateMany({
          where: {
            id: item.productId,
            stock: { gte: item.quantity },
          },
          data: {
            stock: { decrement: item.quantity },
          },
        });
        if (updated.count === 0) {
          throw new Error("STOCK_ERROR");
        }
      }

      return tx.order.create({
        data: {
          orderNumber,
          status: "PENDING",
          totalAmount,
          shippingCost,
          discountAmount: 0,
          paymentMethod: "COD",
          notes: data.notes || null,
          shippingAddress: {
            fullName: data.customerName,
            phone: data.customerPhone,
            email: data.customerEmail || null,
            province: data.province,
            city: data.city,
            address: data.address,
            postalCode: data.postalCode || null,
          },
          items: {
            create: orderItemsData,
          },
        },
        include: {
          items: true,
        },
      });
    });

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        totalAmount: order.totalAmount,
        status: order.status,
      },
    });
  } catch (error: any) {
    console.error("Create order error:", error);
    if (error?.message === "STOCK_ERROR") {
      return NextResponse.json(
        { error: "موجودی یکی از محصولات در لحظه ثبت کافی نبود. لطفاً دوباره تلاش کنید." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "خطا در ثبت سفارش. لطفاً دوباره تلاش کنید." },
      { status: 500 }
    );
  }
}
