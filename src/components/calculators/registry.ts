import type { ComponentType } from "react";
import { Anchor, Ship, Boxes, Landmark, Scale, Percent, Truck, TrendingUp, LineChart, PieChart, BadgePercent, Banknote, Calculator, Repeat, Coins, HandCoins, Ruler, Maximize2, Thermometer, Weight } from "lucide-react";
import { CurrencyConverter, CifCalculator, FobCalculator, LandedCostCalculator, FreightCalculator, CustomsDutyCalculator, DimensionalWeightCalculator } from "./trade";
import { MoqCalculator, MarginCalculator, QuoteComparison, DiscountCalculator, VatCalculator, PercentageCalculator, CompoundInterestCalculator, SimpleInterestCalculator, EmiCalculator, RoiCalculator, PaybackCalculator } from "./money";
import { VolumeConverter, WeightConverter, LengthConverter, AreaConverter, TemperatureConverter } from "./convert";

export interface CalcDef {
  id: string;
  name: string;
  description: string;
  category: string;
  component: ComponentType;
}

export const CALCULATORS: CalcDef[] = [
  { id: "currency", name: "Currency Converter", description: "Convert between 16 world currencies", category: "Money", component: CurrencyConverter },
  { id: "cif", name: "CIF Price", description: "FOB → CIF with insurance & freight", category: "Trade", component: CifCalculator },
  { id: "fob", name: "FOB Price", description: "Derive FOB from CIF quotation", category: "Trade", component: FobCalculator },
  { id: "landed-cost", name: "Landed Cost", description: "True import cost with duties & taxes", category: "Trade", component: LandedCostCalculator },
  { id: "freight", name: "Freight Cost", description: "Sea, air, rail and road estimates", category: "Trade", component: FreightCalculator },
  { id: "customs-duty", name: "Customs Duty", description: "Import duty + VAT on CIF value", category: "Trade", component: CustomsDutyCalculator },
  { id: "dimensional-weight", name: "Volumetric Weight", description: "Chargeable weight for air/courier", category: "Trade", component: DimensionalWeightCalculator },
  { id: "moq", name: "MOQ & Break-Even", description: "Minimum profitable order quantity", category: "Business", component: MoqCalculator },
  { id: "margin", name: "Margin & Markup", description: "Pricing health for products", category: "Business", component: MarginCalculator },
  { id: "quote-comparison", name: "Quote Comparison", description: "AI-weighted scoring of quotes", category: "Business", component: QuoteComparison },
  { id: "discount", name: "Discount", description: "Final price after trade discount", category: "Money", component: DiscountCalculator },
  { id: "vat", name: "GST / VAT", description: "Add or extract tax on invoices", category: "Money", component: VatCalculator },
  { id: "percentage", name: "Percentage", description: "Everyday percentage math", category: "Money", component: PercentageCalculator },
  { id: "compound-interest", name: "Compound Interest", description: "Growth projections over time", category: "Finance", component: CompoundInterestCalculator },
  { id: "simple-interest", name: "Simple Interest", description: "Flat interest on trade credit", category: "Finance", component: SimpleInterestCalculator },
  { id: "emi", name: "EMI / Loan", description: "Financing for equipment & cargo", category: "Finance", component: EmiCalculator },
  { id: "roi", name: "ROI", description: "Return on trade investments", category: "Finance", component: RoiCalculator },
  { id: "payback", name: "Payback Period", description: "Time to recover an investment", category: "Finance", component: PaybackCalculator },
  { id: "volume", name: "Volume Converter", description: "CBM, liters, gallons, cubic feet", category: "Converter", component: VolumeConverter },
  { id: "weight", name: "Weight Converter", description: "MT, kg, lbs, tons", category: "Converter", component: WeightConverter },
  { id: "length", name: "Length Converter", description: "Meters, feet, inches, miles", category: "Converter", component: LengthConverter },
  { id: "area", name: "Area Converter", description: "m², hectares, acres, ft²", category: "Converter", component: AreaConverter },
  { id: "temperature", name: "Temperature Converter", description: "Celsius, Fahrenheit, Kelvin", category: "Converter", component: TemperatureConverter },
];

export const CALCULATOR_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  currency: Percent,
  cif: Ship,
  fob: Anchor,
  "landed-cost": Boxes,
  freight: Truck,
  "customs-duty": Landmark,
  "dimensional-weight": Scale,
  moq: LineChart,
  margin: PieChart,
  "quote-comparison": Scale,
  discount: BadgePercent,
  vat: Banknote,
  percentage: Calculator,
  "compound-interest": Repeat,
  "simple-interest": Coins,
  emi: HandCoins,
  roi: TrendingUp,
  payback: Repeat,
  volume: Boxes,
  weight: Weight,
  length: Ruler,
  area: Maximize2,
  temperature: Thermometer,
};

export const CALC_CATEGORIES = ["Trade", "Business", "Money", "Finance", "Converter"];

export function getCalculator(id: string): CalcDef | undefined {
  return CALCULATORS.find((c) => c.id === id);
}
