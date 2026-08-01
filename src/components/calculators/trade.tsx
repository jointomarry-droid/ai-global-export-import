"use client";

import { useState } from "react";
import { Anchor, Ship, Boxes, Landmark, Scale, Percent, Truck } from "lucide-react";
import { CalcShell, NumberField, SelectField, ResultRow, ResultPanel, parseNum, fmt } from "./framework";

export function CurrencyConverter() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const rates: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.79, JPY: 151.2, CNY: 7.24, INR: 83.4, AED: 3.67, SGD: 1.35 };
  const amt = parseNum(amount);
  const result = (amt * rates[from]) / rates[to];

  return (
    <CalcShell
      icon={<Percent className="h-5 w-5" />}
      title="Currency Converter"
      description="Convert trade prices between major world currencies instantly."
      onReset={() => setAmount("1000")}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Amount" value={amount} onChange={setAmount} />
        <SelectField label="From" value={from} onChange={setFrom} options={Object.keys(rates).map((c) => ({ value: c, label: c }))} />
        <SelectField label="To" value={to} onChange={setTo} options={Object.keys(rates).map((c) => ({ value: c, label: c }))} />
      </div>
      <ResultPanel title="Converted Amount">
        <ResultRow label="Rate" value={`1 ${from} = ${fmt(rates[from] / rates[to])} ${to}`} />
        <ResultRow label={`${fmt(amt)} ${from}`} value={fmt(result, to)} highlight />
      </ResultPanel>
    </CalcShell>
  );
}

export function CifCalculator() {
  const [fob, setFob] = useState("1000");
  const [freight, setFreight] = useState("200");
  const [insurance, setInsurance] = useState("8");
  const [insuranceIsPercent, setInsuranceIsPercent] = useState(true);
  const fobValue = parseNum(fob);
  const freightValue = parseNum(freight);
  const insuranceValue = insuranceIsPercent ? fobValue * (parseNum(insurance) / 100) : parseNum(insurance);
  const cif = fobValue + freightValue + insuranceValue;

  return (
    <CalcShell
      icon={<Ship className="h-5 w-5" />}
      title="CIF Price Calculator"
      description="Compute CIF (Cost, Insurance & Freight) from your FOB price."
      onReset={() => { setFob("1000"); setFreight("200"); setInsurance("8"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="FOB Price (USD)" value={fob} onChange={setFob} suffix="USD" />
        <NumberField label="Freight Cost" value={freight} onChange={setFreight} suffix="USD" />
        <div>
          <div className="flex items-center justify-between">
            <label className="label">Insurance</label>
            <select
              value={insuranceIsPercent ? "percent" : "flat"}
              onChange={(e) => setInsuranceIsPercent(e.target.value === "percent")}
              className="mb-1.5 rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="percent">% of FOB</option>
              <option value="flat">Flat (USD)</option>
            </select>
          </div>
          <input type="number" value={insurance} onChange={(e) => setInsurance(e.target.value)} className="input" />
        </div>
      </div>
      <ResultPanel title="CIF Breakdown">
        <ResultRow label="FOB value" value={fmt(fobValue, "USD")} />
        <ResultRow label="Freight" value={fmt(freightValue, "USD")} />
        <ResultRow label="Insurance" value={fmt(insuranceValue, "USD")} />
        <ResultRow label="CIF Price" value={fmt(cif, "USD")} highlight />
        <ResultRow label="Insurance markup on FOB" value={`${((insuranceValue / fobValue) * 100).toFixed(2)}%`} />
      </ResultPanel>
    </CalcShell>
  );
}

export function FobCalculator() {
  const [cif, setCif] = useState("1280");
  const [freight, setFreight] = useState("200");
  const [insurance, setInsurance] = useState("80");
  const cifValue = parseNum(cif);
  const fob = cifValue - parseNum(freight) - parseNum(insurance);

  return (
    <CalcShell
      icon={<Anchor className="h-5 w-5" />}
      title="FOB Price Calculator"
      description="Derive your FOB price from a CIF quotation."
      onReset={() => { setCif("1280"); setFreight("200"); setInsurance("80"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="CIF Price (USD)" value={cif} onChange={setCif} suffix="USD" />
        <NumberField label="Freight (USD)" value={freight} onChange={setFreight} suffix="USD" />
        <NumberField label="Insurance (USD)" value={insurance} onChange={setInsurance} suffix="USD" />
      </div>
      <ResultPanel title="Result">
        <ResultRow label="CIF price" value={fmt(cifValue, "USD")} />
        <ResultRow label="Minus freight" value={`- ${fmt(parseNum(freight), "USD")}`} />
        <ResultRow label="Minus insurance" value={`- ${fmt(parseNum(insurance), "USD")}`} />
        <ResultRow label="FOB Price" value={fmt(fob, "USD")} highlight />
      </ResultPanel>
    </CalcShell>
  );
}

export function LandedCostCalculator() {
  const [productCost, setProductCost] = useState("1000");
  const [freight, setFreight] = useState("220");
  const [insurance, setInsurance] = useState("35");
  const [dutyRate, setDutyRate] = useState("5");
  const [vatRate, setVatRate] = useState("10");
  const [portHandling, setPortHandling] = useState("120");
  const [inland, setInland] = useState("80");

  const cost = parseNum(productCost);
  const totalBeforeDuty = cost + parseNum(freight) + parseNum(insurance) + parseNum(portHandling);
  const duty = totalBeforeDuty * (parseNum(dutyRate) / 100);
  const vat = (totalBeforeDuty + duty) * (parseNum(vatRate) / 100);
  const landed = totalBeforeDuty + duty + vat + parseNum(inland);

  return (
    <CalcShell
      icon={<Boxes className="h-5 w-5" />}
      title="Landed Cost Calculator"
      description="The true cost of importing — product + freight + duties + taxes + handling."
      onReset={() => { setProductCost("1000"); setFreight("220"); setInsurance("35"); setDutyRate("5"); setVatRate("10"); setPortHandling("120"); setInland("80"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Product Cost (FOB)" value={productCost} onChange={setProductCost} suffix="USD" />
        <NumberField label="Sea Freight" value={freight} onChange={setFreight} suffix="USD" />
        <NumberField label="Insurance" value={insurance} onChange={setInsurance} suffix="USD" />
        <NumberField label="Port Handling / THC" value={portHandling} onChange={setPortHandling} suffix="USD" />
        <NumberField label="Customs Duty Rate" value={dutyRate} onChange={setDutyRate} suffix="%" />
        <NumberField label="VAT / GST Rate" value={vatRate} onChange={setVatRate} suffix="%" />
        <NumberField label="Inland Delivery" value={inland} onChange={setInland} suffix="USD" />
      </div>
      <ResultPanel title="Landed Cost Breakdown">
        <ResultRow label="Cost + freight + insurance + handling" value={fmt(totalBeforeDuty, "USD")} />
        <ResultRow label={`Customs duty (${parseNum(dutyRate)}%)`} value={fmt(duty, "USD")} />
        <ResultRow label={`VAT/GST (${parseNum(vatRate)}%)`} value={fmt(vat, "USD")} />
        <ResultRow label="Inland delivery" value={fmt(parseNum(inland), "USD")} />
        <ResultRow label="Total Landed Cost" value={fmt(landed, "USD")} highlight />
        <ResultRow label="Duty + tax as % of product cost" value={`${(((landed - cost) / cost) * 100).toFixed(1)}%`} />
      </ResultPanel>
    </CalcShell>
  );
}

export function FreightCalculator() {
  const [mode, setMode] = useState("sea-fcl");
  const [volume, setVolume] = useState("20");
  const [weight, setWeight] = useState("12");
  const [rate, setRate] = useState("40");
  const [rateUnit, setRateUnit] = useState("cbm");

  const vol = parseNum(volume);
  const wt = parseNum(weight);
  let chargeable = vol;
  let cost = 0;
  if (mode === "sea-fcl") {
    cost = 1500 + vol * 40;
  } else if (mode === "sea-lcl") {
    chargeable = Math.max(vol, wt);
    cost = chargeable * parseNum(rate);
  } else if (mode === "air") {
    chargeable = Math.max(vol * 167, wt * 1000);
    cost = (chargeable / 1000) * parseNum(rate);
  } else if (mode === "rail") {
    cost = 800 + vol * 25;
  } else {
    cost = 900 + vol * 30;
  }

  return (
    <CalcShell
      icon={<Truck className="h-5 w-5" />}
      title="Freight Cost Estimator"
      description="Estimate sea, air and land freight for your shipment volume."
      onReset={() => { setMode("sea-lcl"); setVolume("20"); setWeight("12"); setRate("40"); }}
    >
      <SelectField
        label="Transport Mode"
        value={mode}
        onChange={setMode}
        options={[
          { value: "sea-fcl", label: "Sea — Full Container (FCL 40ft)" },
          { value: "sea-lcl", label: "Sea — Consolidated (LCL)" },
          { value: "air", label: "Air Freight" },
          { value: "rail", label: "Rail Freight" },
          { value: "road", label: "Road / Truck" },
        ]}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Cargo Volume" value={volume} onChange={setVolume} suffix="CBM" />
        <NumberField label="Cargo Weight" value={weight} onChange={setWeight} suffix="MT" />
        {(mode === "sea-lcl" || mode === "air") && (
          <>
            <NumberField label="Rate" value={rate} onChange={setRate} suffix={mode === "air" ? "USD/kg" : "USD/CBM"} />
            <SelectField
              label="Rate applied to"
              value={rateUnit}
              onChange={setRateUnit}
              options={[{ value: "cbm", label: "Volume (CBM)" }, { value: "weight", label: "Weight (MT)" }]}
            />
          </>
        )}
      </div>
      <ResultPanel title="Estimate">
        {mode !== "sea-fcl" && mode !== "rail" && mode !== "road" && (
          <ResultRow label="Chargeable basis" value={mode === "air" ? `${chargeable.toLocaleString()} kg` : `${chargeable} CBM`} />
        )}
        <ResultRow label="Estimated freight cost" value={fmt(cost, "USD")} highlight />
        <ResultRow label="Cost per CBM" value={fmt(cost / Math.max(vol, 0.1), "USD")} />
      </ResultPanel>
    </CalcShell>
  );
}

export function CustomsDutyCalculator() {
  const [cifValue, setCifValue] = useState("5000");
  const [dutyRate, setDutyRate] = useState("7.5");
  const [vatRate, setVatRate] = useState("12");
  const [origin, setOrigin] = useState("China");
  const cif = parseNum(cifValue);
  const duty = cif * (parseNum(dutyRate) / 100);
  const vat = (cif + duty) * (parseNum(vatRate) / 100);
  const total = cif + duty + vat;
  const ftas: Record<string, boolean> = { China: false, Vietnam: false, "United States": true, Germany: false, India: false };

  return (
    <CalcShell
      icon={<Landmark className="h-5 w-5" />}
      title="Customs Duty & Tax Calculator"
      description="Estimate import duties and VAT for your CIF value."
      onReset={() => { setCifValue("5000"); setDutyRate("7.5"); setVatRate("12"); setOrigin("China"); }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="CIF Value" value={cifValue} onChange={setCifValue} suffix="USD" />
        <NumberField label="Import Duty Rate" value={dutyRate} onChange={setDutyRate} suffix="%" />
        <NumberField label="VAT / Sales Tax Rate" value={vatRate} onChange={setVatRate} suffix="%" />
        <SelectField label="Country of Origin" value={origin} onChange={setOrigin} options={Object.keys(ftas).map((c) => ({ value: c, label: c }))} />
      </div>
      <ResultPanel title="Import Costs">
        <ResultRow label="CIF value" value={fmt(cif, "USD")} />
        <ResultRow label={`Import duty (${parseNum(dutyRate)}%)`} value={fmt(duty, "USD")} />
        <ResultRow label={`VAT (${parseNum(vatRate)}%)`} value={fmt(vat, "USD")} />
        <ResultRow label="Total payable to customs" value={fmt(duty + vat, "USD")} />
        <ResultRow label="Landed (duty-inclusive)" value={fmt(total, "USD")} highlight />
        <ResultRow label="FTA eligible" value={ftas[origin] ? "Yes — potential 0% duty" : "No — full rate applies"} />
      </ResultPanel>
    </CalcShell>
  );
}

export function DimensionalWeightCalculator() {
  const [length, setLength] = useState("60");
  const [width, setWidth] = useState("40");
  const [height, setHeight] = useState("40");
  const [actual, setActual] = useState("8");
  const [mode, setMode] = useState("air");
  const volWeight = (parseNum(length) * parseNum(width) * parseNum(height)) / (mode === "air" ? 6000 : 5000);
  const chargeable = Math.max(volWeight, parseNum(actual));

  return (
    <CalcShell
      icon={<Scale className="h-5 w-5" />}
      title="Dimensional (Volumetric) Weight"
      description="Calculate chargeable weight for air and courier shipments."
      onReset={() => { setLength("60"); setWidth("40"); setHeight("40"); setActual("8"); setMode("air"); }}
    >
      <SelectField
        label="Shipping Mode"
        value={mode}
        onChange={setMode}
        options={[{ value: "air", label: "Air / Courier (6000)" }, { value: "sea", label: "Sea (5000)" }]}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Length" value={length} onChange={setLength} suffix="cm" />
        <NumberField label="Width" value={width} onChange={setWidth} suffix="cm" />
        <NumberField label="Height" value={height} onChange={setHeight} suffix="cm" />
        <NumberField label="Actual Weight" value={actual} onChange={setActual} suffix="kg" />
      </div>
      <ResultPanel title="Chargeable Weight">
        <ResultRow label="Volumetric weight" value={`${volWeight.toFixed(2)} kg`} />
        <ResultRow label="Actual weight" value={`${parseNum(actual)} kg`} />
        <ResultRow label="Chargeable weight" value={`${chargeable.toFixed(2)} kg`} highlight />
        {chargeable > parseNum(actual) && <ResultRow label="Note" value="Volumetric weight applies" />}
      </ResultPanel>
    </CalcShell>
  );
}
