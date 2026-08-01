"use client";

import { useState } from "react";
import { TrendingUp, Scale, BadgePercent, PieChart, Banknote, Calculator, LineChart, Repeat, Coins, HandCoins } from "lucide-react";
import { CalcShell, NumberField, SelectField, ResultRow, ResultPanel, parseNum, fmt } from "./framework";

export function MoqCalculator() {
  const [fixedCost, setFixedCost] = useState("5000");
  const [unitCost, setUnitCost] = useState("8");
  const [price, setPrice] = useState("12");
  const [buyerQty, setBuyerQty] = useState("2000");

  const fixed = parseNum(fixedCost);
  const unit = parseNum(unitCost);
  const sell = parseNum(price);
  const qty = parseNum(buyerQty);
  const marginPerUnit = sell - unit;
  const breakEven = marginPerUnit > 0 ? Math.ceil(fixed / marginPerUnit) : Infinity;
  const profitAtQty = qty * marginPerUnit - fixed;

  return (
    <CalcShell
      icon={<LineChart className="h-5 w-5" />}
      title="MOQ & Break-Even Calculator"
      description="Find the minimum order quantity that makes your deal profitable."
      onReset={() => { setFixedCost("5000"); setUnitCost("8"); setPrice("12"); setBuyerQty("2000"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Fixed Costs (setup, tooling)" value={fixedCost} onChange={setFixedCost} suffix="USD" />
        <NumberField label="Unit Production Cost" value={unitCost} onChange={setUnitCost} suffix="USD" />
        <NumberField label="Selling Price / Unit" value={price} onChange={setPrice} suffix="USD" />
        <NumberField label="Buyer Requested Qty" value={buyerQty} onChange={setBuyerQty} suffix="pcs" />
      </div>
      <ResultPanel title="MOQ Analysis">
        <ResultRow label="Contribution margin / unit" value={fmt(marginPerUnit, "USD")} />
        <ResultRow label="Break-even quantity" value={isFinite(breakEven) ? `${breakEven.toLocaleString()} pcs` : "Unprofitable at any qty"} highlight />
        <ResultRow label={`Profit at ${qty.toLocaleString()} pcs`} value={fmt(profitAtQty, "USD")} />
        <ResultRow label="Safe MOQ (break-even × 1.2)" value={isFinite(breakEven) ? `${Math.ceil(breakEven * 1.2).toLocaleString()} pcs` : "—"} />
      </ResultPanel>
    </CalcShell>
  );
}

export function MarginCalculator() {
  const [cost, setCost] = useState("100");
  const [price, setPrice] = useState("150");
  const costValue = parseNum(cost);
  const priceValue = parseNum(price);
  const profit = priceValue - costValue;
  const margin = priceValue > 0 ? (profit / priceValue) * 100 : 0;
  const markup = costValue > 0 ? (profit / costValue) * 100 : 0;

  return (
    <CalcShell
      icon={<PieChart className="h-5 w-5" />}
      title="Profit Margin & Markup"
      description="Understand margin vs markup to price products profitably."
      onReset={() => { setCost("100"); setPrice("150"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Cost Price (Landed)" value={cost} onChange={setCost} suffix="USD" />
        <NumberField label="Selling Price" value={price} onChange={setPrice} suffix="USD" />
      </div>
      <ResultPanel title="Pricing Health">
        <ResultRow label="Gross profit" value={fmt(profit, "USD")} />
        <ResultRow label="Profit margin" value={`${margin.toFixed(1)}%`} highlight />
        <ResultRow label="Markup on cost" value={`${markup.toFixed(1)}%`} />
      </ResultPanel>
    </CalcShell>
  );
}

export function QuoteComparison() {
  const [quotes, setQuotes] = useState([{ name: "Supplier A", price: "950", delivery: "30", quality: "8" }, { name: "Supplier B", price: "980", delivery: "20", quality: "9" }, { name: "Supplier C", price: "905", delivery: "40", quality: "7" }]);

  const updateQuote = (idx: number, key: keyof (typeof quotes)[number], value: string) => {
    setQuotes((q) => q.map((item, i) => (i === idx ? { ...item, [key]: value } : item)));
  };

  const scored = quotes
    .map((q, i) => {
      const priceScore = parseNum(q.price) > 0 ? 1000 / parseNum(q.price) : 0;
      const deliveryScore = parseNum(q.delivery) > 0 ? 100 / parseNum(q.delivery) : 0;
      const quality = parseNum(q.quality);
      const total = priceScore * 0.4 + deliveryScore * 0.3 + quality * 0.3;
      return { ...q, priceScore, deliveryScore, total, idx: i };
    })
    .sort((a, b) => b.total - a.total);

  return (
    <CalcShell
      icon={<Scale className="h-5 w-5" />}
      title="Quote Comparison (AI Scoring)"
      description="Score supplier quotes by price, delivery time and quality with weighted AI scoring."
      onReset={() => setQuotes([{ name: "Supplier A", price: "950", delivery: "30", quality: "8" }, { name: "Supplier B", price: "980", delivery: "20", quality: "9" }, { name: "Supplier C", price: "905", delivery: "40", quality: "7" }])}
    >
      <div className="space-y-4">
        {quotes.map((q, idx) => (
          <div key={idx} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <input value={q.name} onChange={(e) => updateQuote(idx, "name", e.target.value)} className="input !py-1.5 text-xs" placeholder="Name" />
              <NumberField label="Price (USD)" value={q.price} onChange={(v) => updateQuote(idx, "price", v)} />
              <NumberField label="Delivery (days)" value={q.delivery} onChange={(v) => updateQuote(idx, "delivery", v)} />
              <NumberField label="Quality (1-10)" value={q.quality} onChange={(v) => updateQuote(idx, "quality", v)} />
            </div>
          </div>
        ))}
        <button onClick={() => setQuotes([...quotes, { name: `Supplier ${String.fromCharCode(65 + quotes.length)}`, price: "1000", delivery: "30", quality: "8" }])} className="btn-outline w-full !py-2 text-xs">
          Add Quote
        </button>
      </div>
      <ResultPanel title="AI Ranking">
        {scored.map((q, i) => (
          <ResultRow key={q.idx} label={`${i + 1}. ${q.name}`} value={`Score ${q.total.toFixed(1)}`} highlight={i === 0} />
        ))}
        <p className="pt-1 text-xs text-slate-400">Weighted: price 40% · delivery 30% · quality 30%</p>
      </ResultPanel>
    </CalcShell>
  );
}

export function DiscountCalculator() {
  const [original, setOriginal] = useState("500");
  const [discount, setDiscount] = useState("20");
  const orig = parseNum(original);
  const disc = parseNum(discount);
  const savings = orig * (disc / 100);
  const finalPrice = orig - savings;

  return (
    <CalcShell
      icon={<BadgePercent className="h-5 w-5" />}
      title="Discount Calculator"
      description="Calculate final price and savings after a trade discount."
      onReset={() => { setOriginal("500"); setDiscount("20"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Original Price" value={original} onChange={setOriginal} suffix="USD" />
        <NumberField label="Discount" value={discount} onChange={setDiscount} suffix="%" />
      </div>
      <ResultPanel title="Result">
        <ResultRow label="You save" value={fmt(savings, "USD")} />
        <ResultRow label="Final price" value={fmt(finalPrice, "USD")} highlight />
      </ResultPanel>
    </CalcShell>
  );
}

export function VatCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("20");
  const [mode, setMode] = useState("exclusive");
  const amt = parseNum(amount);
  const r = parseNum(rate) / 100;
  const vat = mode === "exclusive" ? amt * r : amt - amt / (1 + r);
  const gross = mode === "exclusive" ? amt + vat : amt;

  return (
    <CalcShell
      icon={<Banknote className="h-5 w-5" />}
      title="GST / VAT Calculator"
      description="Add or extract VAT/GST from trade invoices."
      onReset={() => { setAmount("1000"); setRate("20"); setMode("exclusive"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Net / Gross Amount" value={amount} onChange={setAmount} suffix="USD" />
        <NumberField label="VAT / GST Rate" value={rate} onChange={setRate} suffix="%" />
        <SelectField
          label="Amount is"
          value={mode}
          onChange={setMode}
          options={[{ value: "exclusive", label: "Net (VAT excluded)" }, { value: "inclusive", label: "Gross (VAT included)" }]}
        />
      </div>
      <ResultPanel title="VAT Result">
        <ResultRow label="VAT amount" value={fmt(vat, "USD")} />
        <ResultRow label={mode === "exclusive" ? "Gross total" : "Net amount"} value={fmt(gross, "USD")} highlight />
      </ResultPanel>
    </CalcShell>
  );
}

export function PercentageCalculator() {
  const [value, setValue] = useState("250");
  const [pct, setPct] = useState("10");
  const [base, setBase] = useState("2000");
  const v = parseNum(value);
  const p = parseNum(pct);
  const b = parseNum(base);

  return (
    <CalcShell
      icon={<Calculator className="h-5 w-5" />}
      title="Percentage Calculator"
      description="Everyday percentage math for trade negotiations."
      onReset={() => { setValue("250"); setPct("10"); setBase("2000"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Value" value={value} onChange={setValue} />
        <NumberField label="Percentage" value={pct} onChange={setPct} suffix="%" />
        <NumberField label="Base (of which)" value={base} onChange={setBase} />
      </div>
      <ResultPanel title="Results">
        <ResultRow label={`${pct}% of ${fmt(v)}`} value={fmt((p / 100) * v)} />
        <ResultRow label={`${fmt(v)} is % of ${fmt(b)}`} value={`${b ? ((v / b) * 100).toFixed(2) : 0}%`} highlight />
        <ResultRow label={`Add ${pct}% to ${fmt(v)}`} value={fmt(v * (1 + p / 100))} />
        <ResultRow label={`Subtract ${pct}% from ${fmt(v)}`} value={fmt(v * (1 - p / 100))} />
      </ResultPanel>
    </CalcShell>
  );
}

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("5");
  const [frequency, setFrequency] = useState("12");
  const P = parseNum(principal);
  const r = parseNum(rate) / 100;
  const n = parseNum(frequency);
  const t = parseNum(years);
  const amount = P * Math.pow(1 + r / n, n * t);
  const interest = amount - P;

  return (
    <CalcShell
      icon={<Repeat className="h-5 w-5" />}
      title="Compound Interest Calculator"
      description="Project growth of trade finance deposits or loans."
      onReset={() => { setPrincipal("10000"); setRate("8"); setYears("5"); setFrequency("12"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Principal" value={principal} onChange={setPrincipal} suffix="USD" />
        <NumberField label="Annual Interest Rate" value={rate} onChange={setRate} suffix="%" />
        <NumberField label="Years" value={years} onChange={setYears} />
        <SelectField label="Compounding" value={frequency} onChange={setFrequency} options={[{ value: "1", label: "Annually" }, { value: "4", label: "Quarterly" }, { value: "12", label: "Monthly" }, { value: "365", label: "Daily" }]} />
      </div>
      <ResultPanel title="Growth">
        <ResultRow label="Future value" value={fmt(amount, "USD")} highlight />
        <ResultRow label="Total interest earned" value={fmt(interest, "USD")} />
        <ResultRow label="Growth multiple" value={`${(amount / Math.max(P, 0.01)).toFixed(2)}x`} />
      </ResultPanel>
    </CalcShell>
  );
}

export function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("6");
  const [years, setYears] = useState("3");
  const P = parseNum(principal);
  const r = parseNum(rate) / 100;
  const t = parseNum(years);
  const interest = P * r * t;

  return (
    <CalcShell
      icon={<Coins className="h-5 w-5" />}
      title="Simple Interest Calculator"
      description="Compute flat interest for short-term trade credit."
      onReset={() => { setPrincipal("10000"); setRate("6"); setYears("3"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Principal" value={principal} onChange={setPrincipal} suffix="USD" />
        <NumberField label="Annual Rate" value={rate} onChange={setRate} suffix="%" />
        <NumberField label="Period" value={years} onChange={setYears} suffix="years" />
      </div>
      <ResultPanel title="Result">
        <ResultRow label="Simple interest" value={fmt(interest, "USD")} />
        <ResultRow label="Total payable" value={fmt(P + interest, "USD")} highlight />
      </ResultPanel>
    </CalcShell>
  );
}

export function EmiCalculator() {
  const [amount, setAmount] = useState("50000");
  const [rate, setRate] = useState("12");
  const [tenure, setTenure] = useState("24");
  const P = parseNum(amount);
  const monthlyRate = parseNum(rate) / 100 / 12;
  const n = parseNum(tenure);
  const emi = monthlyRate > 0 ? (P * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1) : P / n;
  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  return (
    <CalcShell
      icon={<HandCoins className="h-5 w-5" />}
      title="EMI / Loan Calculator"
      description="Plan financing for equipment, shipments and working capital."
      onReset={() => { setAmount("50000"); setRate("12"); setTenure("24"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Loan Amount" value={amount} onChange={setAmount} suffix="USD" />
        <NumberField label="Annual Interest Rate" value={rate} onChange={setRate} suffix="%" />
        <NumberField label="Tenure" value={tenure} onChange={setTenure} suffix="months" />
      </div>
      <ResultPanel title="EMI Plan">
        <ResultRow label="Monthly EMI" value={fmt(emi, "USD")} highlight />
        <ResultRow label="Total interest" value={fmt(totalInterest, "USD")} />
        <ResultRow label="Total repayment" value={fmt(totalPayment, "USD")} />
      </ResultPanel>
    </CalcShell>
  );
}

export function RoiCalculator() {
  const [investment, setInvestment] = useState("10000");
  const [gain, setGain] = useState("14000");
  const [years, setYears] = useState("2");
  const I = parseNum(investment);
  const G = parseNum(gain);
  const profit = G - I;
  const roi = I > 0 ? (profit / I) * 100 : 0;
  const annualized = parseNum(years) > 0 ? Math.pow(G / Math.max(I, 0.01), 1 / parseNum(years)) - 1 : 0;

  return (
    <CalcShell
      icon={<TrendingUp className="h-5 w-5" />}
      title="ROI Calculator"
      description="Measure the return on your trade investments."
      onReset={() => { setInvestment("10000"); setGain("14000"); setYears("2"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Investment" value={investment} onChange={setInvestment} suffix="USD" />
        <NumberField label="Final Value" value={gain} onChange={setGain} suffix="USD" />
        <NumberField label="Period" value={years} onChange={setYears} suffix="years" />
      </div>
      <ResultPanel title="Return Analysis">
        <ResultRow label="Net profit" value={fmt(profit, "USD")} />
        <ResultRow label="ROI" value={`${roi.toFixed(1)}%`} highlight />
        <ResultRow label="Annualized return (CAGR)" value={`${(annualized * 100).toFixed(1)}%`} />
      </ResultPanel>
    </CalcShell>
  );
}

export function PaybackCalculator() {
  const [cost, setCost] = useState("20000");
  const [monthly, setMonthly] = useState("3500");
  const C = parseNum(cost);
  const M = parseNum(monthly);
  const months = M > 0 ? Math.ceil(C / M) : Infinity;
  const years = Math.floor(months / 12);
  const remMonths = months % 12;

  return (
    <CalcShell
      icon={<Repeat className="h-5 w-5" />}
      title="Payback Period Calculator"
      description="How quickly will an equipment or marketing investment pay for itself?"
      onReset={() => { setCost("20000"); setMonthly("3500"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Total Investment" value={cost} onChange={setCost} suffix="USD" />
        <NumberField label="Monthly Net Cash Flow" value={monthly} onChange={setMonthly} suffix="USD" />
      </div>
      <ResultPanel title="Payback">
        <ResultRow label="Payback period" value={isFinite(months) ? `${months.toLocaleString()} months (${years}y ${remMonths}m)` : "Never"} highlight />
        <ResultRow label="Monthly return rate" value={`${M > 0 ? ((M / C) * 100).toFixed(1) : 0}%`} />
      </ResultPanel>
    </CalcShell>
  );
}
