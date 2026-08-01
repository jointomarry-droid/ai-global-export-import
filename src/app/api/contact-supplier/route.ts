import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { json, error } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message, supplierSlug, supplierName } = body;
    if (!name || !email || !message) return error("Name, email and message are required.");
    const supplier = supplierSlug ? await prisma.supplier.findUnique({ where: { slug: supplierSlug } }) : null;
    let demoUser = await prisma.user.findUnique({ where: { email: "demo@aiglobal.com" } });
    if (!demoUser) {
      demoUser = await prisma.user.create({
        data: { email: "demo@aiglobal.com", name: "Demo Buyer" },
      });
    }
    await prisma.inquiry.create({
      data: {
        userId: demoUser.id,
        subject: `Inquiry for ${supplierName ?? "supplier"}`,
        message: `To: ${supplierName ?? "Supplier"}${supplier?.email ? ` <${supplier.email}>` : ""}\nFrom: ${name} <${email}>\n\n${message}`,
      },
    });
    return json({ ok: true });
  } catch {
    return error("Failed to send message.", 500);
  }
}
