export const CURRENCIES: Record<string, { code: string; symbol: string; name: string; rate: number }> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", rate: 1 },
  EUR: { code: "EUR", symbol: "€", name: "Euro", rate: 0.92 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", rate: 0.79 },
  JPY: { code: "JPY", symbol: "¥", name: "Japanese Yen", rate: 151.2 },
  CNY: { code: "CNY", symbol: "¥", name: "Chinese Yuan", rate: 7.24 },
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee", rate: 83.4 },
  VND: { code: "VND", symbol: "₫", name: "Vietnamese Dong", rate: 25480 },
  KRW: { code: "KRW", symbol: "₩", name: "South Korean Won", rate: 1360 },
  BRL: { code: "BRL", symbol: "R$", name: "Brazilian Real", rate: 5.1 },
  AED: { code: "AED", symbol: "د.إ", name: "UAE Dirham", rate: 3.67 },
  TRY: { code: "TRY", symbol: "₺", name: "Turkish Lira", rate: 32.1 },
  IDR: { code: "IDR", symbol: "Rp", name: "Indonesian Rupiah", rate: 16200 },
  THB: { code: "THB", symbol: "฿", name: "Thai Baht", rate: 36.4 },
  SGD: { code: "SGD", symbol: "S$", name: "Singapore Dollar", rate: 1.35 },
  MXN: { code: "MXN", symbol: "Mex$", name: "Mexican Peso", rate: 17.2 },
  CAD: { code: "CAD", symbol: "C$", name: "Canadian Dollar", rate: 1.36 },
  EUR_ALT: { code: "EUR", symbol: "€", name: "Euro", rate: 0.92 },
};

export const SUPPORTED_CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "JPY",
  "CNY",
  "INR",
  "VND",
  "KRW",
  "BRL",
  "AED",
  "TRY",
  "IDR",
  "THB",
  "SGD",
  "MXN",
  "CAD",
];

export function currencySymbol(code: string): string {
  return CURRENCIES[code]?.symbol ?? CURRENCIES.USD.symbol;
}

export function convertCurrency(amount: number, from: string, to: string): number {
  const fromRate = CURRENCIES[from]?.rate ?? 1;
  const toRate = CURRENCIES[to]?.rate ?? 1;
  return (amount * fromRate) / toRate;
}

export function formatMoney(
  amount: number,
  currency = "USD",
  options: { compact?: boolean; decimals?: number } = {},
): string {
  const { compact = false, decimals } = options;
  const symbol = currencySymbol(currency);
  const rounded = Math.round(amount * 100) / 100;
  const value = rounded >= 10000 && compact ? rounded / 1000 : rounded;
  const suffix = compact && rounded >= 10000 ? "k" : "";
  const digits =
    decimals ??
    (rounded >= 100 ? 0 : rounded >= 10 ? 1 : 2);
  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${symbol}${formatted}${suffix}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

export function formatCompact(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 10_000) return `${(value / 1000).toFixed(1)}k`;
  return value.toLocaleString("en-US");
}

export function priceRange(priceMin: number, priceMax: number, currency = "USD"): string {
  return `${formatMoney(priceMin, currency)} – ${formatMoney(priceMax, currency)}`;
}
