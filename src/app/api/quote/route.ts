import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { json, error } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { rfqId, supplierName, email, price, delivery, terms, note } = body;

    if (!rfqId || !supplierName || !email || !price || isNaN(price)) {
      return error("Supplier name, email and a valid price are required.");
    }

    let supplier = await prisma.supplier.findFirst({ where: { name: supplierName } });
    if (!supplier) {
      supplier = await prisma.supplier.create({
        data: {
          name: supplierName,
          slug: `${supplierName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Math.random().toString(36).slice(2, 5)}`,
          type: "supplier",
          countryId: (await prisma.country.findFirst())!.id,
          description: `Supplier profile created from a quote submission for ${body.rfqTitle ?? "an RFQ"}.`,
          email: email ?? "",
        },
      });
    }

    await prisma.quote.create({
      data: {
        rfqId,
        supplierId: supplier.id,
        price,
        delivery: delivery ?? null,
        terms: terms ?? null,
        note: note ?? null,
      },
    });

    return json({ ok: true });
  } catch (e) {
    console.error(e);
    return error("Failed to submit quote. Please try again.", 500);
  }
}
