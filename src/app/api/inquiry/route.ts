import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { json, error } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, quantity, message, productId, productTitle } = body;

    if (!name || !email || !message) {
      return error("Name, email and message are required.");
    }

    let demoUser = await prisma.user.findUnique({ where: { email: "demo@aiglobal.com" } });
    if (!demoUser) {
      demoUser = await prisma.user.create({
        data: { email: "demo@aiglobal.com", name: "Demo Buyer" },
      });
    }

    await prisma.inquiry.create({
      data: {
        userId: demoUser.id,
        productId: productId ?? null,
        subject: `Inquiry about ${productTitle ?? "your product"}`,
        message: `From: ${name}${company ? ` (${company})` : ""}${quantity ? `\nQuantity: ${quantity}` : ""}\n\n${message}`,
      },
    });

    return json({ ok: true });
  } catch {
    return error("Failed to send inquiry. Please try again.", 500);
  }
}
