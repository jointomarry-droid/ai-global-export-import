import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { json, error, slugify } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, categorySlug, countryId, quantity, targetPrice, deadline, requirements, contactEmail, company } = body;

    if (!title || !description || !categorySlug || !countryId || !contactEmail) {
      return error("Title, description, category, country and contact email are required.");
    }

    const category = await prisma.category.findUnique({ where: { slug: categorySlug } });
    if (!category) return error("Invalid category.", 404);

    let demoUser = await prisma.user.findUnique({ where: { email: "demo@aiglobal.com" } });
    if (!demoUser) {
      demoUser = await prisma.user.create({
        data: { email: "demo@aiglobal.com", name: "Demo Buyer" },
      });
    }

    const rfq = await prisma.rfq.create({
      data: {
        title,
        slug: slugify(title),
        description,
        categoryId: category.id,
        countryId,
        quantity: quantity ? parseInt(quantity) : null,
        targetPrice: targetPrice ?? null,
        deadline: deadline ?? null,
        requirements: requirements ?? "",
        contactEmail,
        company: company ?? null,
        userId: demoUser.id,
      },
    });

    return json({ ok: true, slug: rfq.slug }, 201);
  } catch (e) {
    console.error(e);
    return error("Failed to post request. Please try again.", 500);
  }
}
