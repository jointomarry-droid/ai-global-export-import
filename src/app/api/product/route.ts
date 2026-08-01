import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { json, error } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, categoryId, countryId, priceMin, priceMax, currency, unit, moq, tags, companyName, contactEmail } = body;

    if (!title || !description || !categoryId || !countryId || !priceMin || !priceMax || !moq || !companyName || !contactEmail) {
      return error("All required fields must be provided.");
    }

    let supplier = await prisma.supplier.findFirst({ where: { name: companyName } });
    if (!supplier) {
      supplier = await prisma.supplier.create({
        data: {
          name: companyName,
          slug: `${companyName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Math.random().toString(36).slice(2, 5)}`,
          type: "supplier",
          countryId,
          description: `Supplier profile created via product listing for ${companyName}.`,
          email: contactEmail ?? "",
        },
      });
    }

    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    const slug =
      title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70) +
      "-" +
      Math.random().toString(36).slice(2, 6);

    await prisma.product.create({
      data: {
        title,
        slug,
        description,
        categoryId,
        supplierId: supplier.id,
        countryId,
        priceMin: parseFloat(priceMin),
        priceMax: parseFloat(priceMax),
        currency: currency ?? "USD",
        unit: unit ?? "piece",
        moq: parseInt(moq),
        tags: JSON.stringify(tags ? tags.split(",").map((t: string) => t.trim()).filter(Boolean) : []),
        keywords: `${title} ${category?.name ?? ""}`.toLowerCase(),
      },
    });

    return json({ ok: true }, 201);
  } catch (e) {
    console.error(e);
    return error("Failed to list product. Please try again.", 500);
  }
}
