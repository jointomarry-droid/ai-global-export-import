import { NextRequest } from "next/server";
import { json, error } from "@/lib/api";
import { convertCurrency, SUPPORTED_CURRENCIES } from "@/lib/currency";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const amount = parseFloat(searchParams.get("amount") ?? "");
  const from = (searchParams.get("from") ?? "USD").toUpperCase();
  const to = (searchParams.get("to") ?? "USD").toUpperCase();

  if (isNaN(amount)) return error("Valid amount is required.");
  if (!SUPPORTED_CURRENCIES.includes(from) || !SUPPORTED_CURRENCIES.includes(to)) {
    return error("Unsupported currency.");
  }

  return json({ amount, from, to, result: convertCurrency(amount, from, to) });
}
