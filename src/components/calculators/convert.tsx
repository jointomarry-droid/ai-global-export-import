"use client";

import { useState } from "react";
import { Boxes, Weight, Ruler, Maximize2, Thermometer } from "lucide-react";
import { CalcShell, NumberField, SelectField, ResultRow, ResultPanel, parseNum } from "./framework";

function UnitConverter({
  title,
  description,
  icon,
  units,
  baseUnit,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  units: Record<string, { label: string; factor: number }>;
  baseUnit: string;
}) {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState(baseUnit);
  const [to, setTo] = useState(baseUnit);
  const v = parseNum(value);
  const result = (v * units[from].factor) / units[to].factor;

  const opts = Object.entries(units).map(([k, u]) => ({ value: k, label: u.label }));

  return (
    <CalcShell icon={icon} title={title} description={description} onReset={() => { setValue("1"); setFrom(baseUnit); setTo(baseUnit); }}>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Value" value={value} onChange={setValue} />
        <SelectField label="From" value={from} onChange={setFrom} options={opts} />
        <SelectField label="To" value={to} onChange={setTo} options={opts} />
      </div>
      <ResultPanel title="Conversion">
        <ResultRow label={`${v} ${units[from].label}`} value={`${result.toLocaleString("en-US", { maximumFractionDigits: 4 })} ${units[to].label}`} highlight />
        <ResultRow label="Conversion factor" value={`1 ${units[from].label} = ${(units[from].factor / units[to].factor).toFixed(4)} ${units[to].label}`} />
      </ResultPanel>
    </CalcShell>
  );
}

export function VolumeConverter() {
  return (
    <UnitConverter
      title="Volume Converter"
      description="Convert CBM, liters, gallons and cubic feet."
      icon={<Boxes className="h-5 w-5" />}
      baseUnit="cbm"
      units={{
        cbm: { label: "Cubic meters (CBM)", factor: 1 },
        liter: { label: "Liters", factor: 1000 },
        gallon: { label: "US Gallons", factor: 264.172 },
        cft: { label: "Cubic feet", factor: 35.3147 },
        mll: { label: "Milliliters", factor: 1000000 },
      }}
    />
  );
}

export function WeightConverter() {
  return (
    <UnitConverter
      title="Weight Converter"
      description="Convert MT, kg, lbs, tons and ounces."
      icon={<Weight className="h-5 w-5" />}
      baseUnit="kg"
      units={{
        kg: { label: "Kilograms", factor: 1 },
        mt: { label: "Metric tons (MT)", factor: 0.001 },
        lb: { label: "Pounds", factor: 2.20462 },
        st: { label: "Short tons", factor: 0.00110231 },
        oz: { label: "Ounces", factor: 35.274 },
      }}
    />
  );
}

export function LengthConverter() {
  return (
    <UnitConverter
      title="Length Converter"
      description="Convert meters, feet, inches and miles."
      icon={<Ruler className="h-5 w-5" />}
      baseUnit="m"
      units={{
        m: { label: "Meters", factor: 1 },
        km: { label: "Kilometers", factor: 0.001 },
        cm: { label: "Centimeters", factor: 100 },
        ft: { label: "Feet", factor: 3.28084 },
        in: { label: "Inches", factor: 39.3701 },
        mi: { label: "Miles", factor: 0.000621371 },
      }}
    />
  );
}

export function AreaConverter() {
  return (
    <UnitConverter
      title="Area Converter"
      description="Convert square meters, acres, hectares and square feet."
      icon={<Maximize2 className="h-5 w-5" />}
      baseUnit="m2"
      units={{
        m2: { label: "Square meters", factor: 1 },
        ha: { label: "Hectares", factor: 0.0001 },
        ac: { label: "Acres", factor: 0.000247105 },
        ft2: { label: "Square feet", factor: 10.7639 },
        yd2: { label: "Square yards", factor: 1.19599 },
      }}
    />
  );
}

export function TemperatureConverter() {
  const [value, setValue] = useState("25");
  const [from, setFrom] = useState("c");
  const [to, setTo] = useState("f");
  const v = parseNum(value);

  const toCelsius = (n: number, unit: string) => {
    if (unit === "f") return ((n - 32) * 5) / 9;
    if (unit === "k") return n - 273.15;
    return n;
  };
  const fromCelsius = (n: number, unit: string) => {
    if (unit === "f") return (n * 9) / 5 + 32;
    if (unit === "k") return n + 273.15;
    return n;
  };
  const result = fromCelsius(toCelsius(v, from), to);
  const labels: Record<string, string> = { c: "°Celsius", f: "°Fahrenheit", k: "Kelvin" };

  return (
    <CalcShell icon={<Thermometer className="h-5 w-5" />} title="Temperature Converter" description="Convert between Celsius, Fahrenheit and Kelvin." onReset={() => { setValue("25"); setFrom("c"); setTo("f"); }}>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Value" value={value} onChange={setValue} />
        <SelectField label="From" value={from} onChange={setFrom} options={[{ value: "c", label: "Celsius" }, { value: "f", label: "Fahrenheit" }, { value: "k", label: "Kelvin" }]} />
        <SelectField label="To" value={to} onChange={setTo} options={[{ value: "c", label: "Celsius" }, { value: "f", label: "Fahrenheit" }, { value: "k", label: "Kelvin" }]} />
      </div>
      <ResultPanel title="Result">
        <ResultRow label={`${v} ${labels[from]}`} value={`${result.toFixed(2)} ${labels[to]}`} highlight />
      </ResultPanel>
    </CalcShell>
  );
}
