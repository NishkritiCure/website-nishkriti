"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  calculateMetabolicAge,
  decodeBMI,
  screenHormonal,
  screenGLP1,
  calculateNishkritiScore,
  calculateInflammationIndex,
} from "@/lib/calculators";

const calculatorMeta: Record<string, { name: string; description: string }> = {
  "metabolic-age": { name: "Metabolic Age Calculator", description: "Estimate your biological age based on key metabolic markers." },
  "bmi-decoder": { name: "BMI Decoder", description: "Beyond the number — what your BMI actually means for metabolic health." },
  "hormonal-screener": { name: "Hormonal Screener", description: "Screen for thyroid, PCOS, and hormonal imbalance risk factors." },
  "glp1-screen": { name: "GLP-1 Eligibility Screen", description: "Check if GLP-1 receptor agonist therapy may be appropriate for you." },
  "nishkriti-score": { name: "Nishkriti Score", description: "Your composite health optimization score across 6 key domains." },
  "inflammation-index": { name: "Inflammation Index", description: "Estimate your systemic inflammation risk from lifestyle and lab markers." },
};

function NumberInput({ label, value, onChange, min, max, step, unit }: {
  label: string; value: number; onChange: (v: number) => void;
  min?: number; max?: number; step?: number; unit?: string;
}) {
  return (
    <div>
      <label className="font-mono text-[8px] tracking-[0.2em] uppercase text-spring block mb-2">
        {label} {unit && <span className="text-ink-faint">({unit})</span>}
      </label>
      <input
        type="number"
        value={value || ""}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step || 1}
        className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-border focus:border-spring/30 focus:outline-none text-cream text-sm transition-colors"
      />
    </div>
  );
}

function CheckboxInput({ label, checked, onChange }: {
  label: string; checked: boolean; onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-3 py-2 cursor-pointer group">
      <div className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
        checked ? "bg-spring border-spring" : "border-border group-hover:border-spring/30"
      }`}>
        {checked && <span className="text-deep text-[10px]">✓</span>}
      </div>
      <span className="text-sm text-ink">{label}</span>
    </label>
  );
}

function ResultCard({ title, value, description, color = "spring" }: {
  title: string; value: string; description: string; color?: string;
}) {
  return (
    <div className="p-5 rounded-2xl bg-white/[0.02] border border-border">
      <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring">{title}</span>
      <div className={`font-display text-3xl font-semibold mt-1 text-${color}`}>{value}</div>
      <p className="text-xs text-ink-muted mt-2 leading-relaxed">{description}</p>
    </div>
  );
}

function MetabolicAgeCalc() {
  const [data, setData] = useState({ age: 35, weight: 75, height: 170, waistCircumference: 85, fastingGlucose: 95, systolicBP: 120, exerciseHoursPerWeek: 3 });
  const [result, setResult] = useState<ReturnType<typeof calculateMetabolicAge> | null>(null);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <NumberInput label="Age" value={data.age} onChange={(v) => setData({ ...data, age: v })} unit="years" />
        <NumberInput label="Weight" value={data.weight} onChange={(v) => setData({ ...data, weight: v })} unit="kg" />
        <NumberInput label="Height" value={data.height} onChange={(v) => setData({ ...data, height: v })} unit="cm" />
        <NumberInput label="Waist" value={data.waistCircumference} onChange={(v) => setData({ ...data, waistCircumference: v })} unit="cm" />
        <NumberInput label="Fasting Glucose" value={data.fastingGlucose} onChange={(v) => setData({ ...data, fastingGlucose: v })} unit="mg/dL" />
        <NumberInput label="Systolic BP" value={data.systolicBP} onChange={(v) => setData({ ...data, systolicBP: v })} unit="mmHg" />
      </div>
      <NumberInput label="Exercise" value={data.exerciseHoursPerWeek} onChange={(v) => setData({ ...data, exerciseHoursPerWeek: v })} unit="hours/week" />
      <button onClick={() => setResult(calculateMetabolicAge(data))} className="w-full py-3 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
        Calculate Metabolic Age
      </button>
      {result && (
        <div className="space-y-3">
          <ResultCard title="Metabolic Age" value={`${result.metabolicAge} years`} description={result.interpretation} />
          <ResultCard title="Delta" value={`${result.delta > 0 ? "+" : ""}${result.delta} years`} description={result.delta > 0 ? "Your metabolism is aging faster than your chronological age." : "Your metabolism is younger than your chronological age."} />
        </div>
      )}
    </div>
  );
}

function BMIDecoderCalc() {
  const [data, setData] = useState({ weight: 75, height: 170, waistCircumference: 85, age: 35 });
  const [result, setResult] = useState<ReturnType<typeof decodeBMI> | null>(null);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <NumberInput label="Weight" value={data.weight} onChange={(v) => setData({ ...data, weight: v })} unit="kg" />
        <NumberInput label="Height" value={data.height} onChange={(v) => setData({ ...data, height: v })} unit="cm" />
        <NumberInput label="Waist" value={data.waistCircumference} onChange={(v) => setData({ ...data, waistCircumference: v })} unit="cm" />
        <NumberInput label="Age" value={data.age} onChange={(v) => setData({ ...data, age: v })} unit="years" />
      </div>
      <button onClick={() => setResult(decodeBMI(data))} className="w-full py-3 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
        Decode BMI
      </button>
      {result && (
        <div className="space-y-3">
          <ResultCard title="BMI" value={`${result.bmi}`} description={`Category: ${result.category}`} />
          <ResultCard title="Metabolic Risk" value={result.metabolicRisk} description={result.recommendation} />
        </div>
      )}
    </div>
  );
}

function HormonalScreenerCalc() {
  const [data, setData] = useState({ age: 30, sex: "female" as "male" | "female", fatigue: false, weightChange: false, moodChanges: false, irregularPeriods: false, hairLoss: false, coldIntolerance: false, acne: false });
  const [result, setResult] = useState<ReturnType<typeof screenHormonal> | null>(null);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <NumberInput label="Age" value={data.age} onChange={(v) => setData({ ...data, age: v })} unit="years" />
        <div>
          <label className="font-mono text-[8px] tracking-[0.2em] uppercase text-spring block mb-2">Sex</label>
          <select value={data.sex} onChange={(e) => setData({ ...data, sex: e.target.value as "male" | "female" })} className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-border focus:border-spring/30 focus:outline-none text-cream text-sm transition-colors">
            <option value="female" className="bg-deep">Female</option>
            <option value="male" className="bg-deep">Male</option>
          </select>
        </div>
      </div>
      <div className="space-y-1">
        <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-spring block mb-2">Symptoms</span>
        <CheckboxInput label="Persistent fatigue" checked={data.fatigue} onChange={(v) => setData({ ...data, fatigue: v })} />
        <CheckboxInput label="Unexplained weight change" checked={data.weightChange} onChange={(v) => setData({ ...data, weightChange: v })} />
        <CheckboxInput label="Mood changes" checked={data.moodChanges} onChange={(v) => setData({ ...data, moodChanges: v })} />
        {data.sex === "female" && <CheckboxInput label="Irregular periods" checked={data.irregularPeriods} onChange={(v) => setData({ ...data, irregularPeriods: v })} />}
        <CheckboxInput label="Hair loss" checked={data.hairLoss} onChange={(v) => setData({ ...data, hairLoss: v })} />
        <CheckboxInput label="Cold intolerance" checked={data.coldIntolerance} onChange={(v) => setData({ ...data, coldIntolerance: v })} />
        <CheckboxInput label="Adult acne" checked={data.acne} onChange={(v) => setData({ ...data, acne: v })} />
      </div>
      <button onClick={() => setResult(screenHormonal(data))} className="w-full py-3 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
        Screen Now
      </button>
      {result && (
        <div className="space-y-3">
          <ResultCard title="Risk Level" value={result.riskLevel} description={result.recommendation} />
          {result.flaggedAreas.length > 0 && (
            <div className="p-4 rounded-xl bg-white/[0.02] border border-border">
              <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring block mb-2">Flagged Areas</span>
              <ul className="space-y-1.5">
                {result.flaggedAreas.map((f, i) => (
                  <li key={i} className="text-xs text-ink-muted flex items-start gap-2">
                    <span className="text-spring">→</span>{f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function GLP1ScreenCalc() {
  const [data, setData] = useState({ bmi: 30, hasType2Diabetes: false, hba1c: 7, priorWeightLossAttempts: 1, comorbidities: [] as string[] });
  const [result, setResult] = useState<ReturnType<typeof screenGLP1> | null>(null);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <NumberInput label="BMI" value={data.bmi} onChange={(v) => setData({ ...data, bmi: v })} step={0.1} />
        <NumberInput label="HbA1c" value={data.hba1c} onChange={(v) => setData({ ...data, hba1c: v })} unit="%" step={0.1} />
      </div>
      <CheckboxInput label="Type 2 Diabetes diagnosis" checked={data.hasType2Diabetes} onChange={(v) => setData({ ...data, hasType2Diabetes: v })} />
      <NumberInput label="Prior Weight Loss Attempts" value={data.priorWeightLossAttempts} onChange={(v) => setData({ ...data, priorWeightLossAttempts: v })} />
      <button onClick={() => setResult(screenGLP1(data))} className="w-full py-3 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
        Check Eligibility
      </button>
      {result && (
        <div className="space-y-3">
          <ResultCard title="Eligibility" value={result.eligible ? "Likely Eligible" : "May Not Qualify"} description={`Score: ${result.score}/8`} />
          <div className="p-4 rounded-xl bg-white/[0.02] border border-border">
            <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring block mb-2">Assessment</span>
            <ul className="space-y-1.5">
              {result.reasoning.map((r, i) => (
                <li key={i} className="text-xs text-ink-muted flex items-start gap-2">
                  <span className="text-spring">→</span>{r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function NishkritiScoreCalc() {
  const [data, setData] = useState({ metabolicScore: 7, hormonalScore: 6, inflammatoryScore: 7, nutritionalScore: 5, sleepScore: 6, fitnessScore: 5 });
  const [result, setResult] = useState<ReturnType<typeof calculateNishkritiScore> | null>(null);

  const domains = [
    { key: "metabolicScore", label: "Metabolic" },
    { key: "hormonalScore", label: "Hormonal" },
    { key: "inflammatoryScore", label: "Inflammatory" },
    { key: "nutritionalScore", label: "Nutritional" },
    { key: "sleepScore", label: "Sleep" },
    { key: "fitnessScore", label: "Fitness" },
  ] as const;

  return (
    <div className="space-y-5">
      <p className="text-xs text-ink-muted">Rate each domain from 0 (poor) to 10 (excellent):</p>
      <div className="grid grid-cols-2 gap-4">
        {domains.map((d) => (
          <NumberInput key={d.key} label={d.label} value={data[d.key]} onChange={(v) => setData({ ...data, [d.key]: Math.min(10, Math.max(0, v)) })} min={0} max={10} unit="/10" />
        ))}
      </div>
      <button onClick={() => setResult(calculateNishkritiScore(data))} className="w-full py-3 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
        Calculate Score
      </button>
      {result && (
        <div className="space-y-3">
          <ResultCard title="Nishkriti Score" value={`${result.total}/10 (${result.grade})`} description={result.recommendation} />
          <ResultCard title="Weakest Domain" value={result.weakest} description="Focus your optimization here for the greatest impact." />
        </div>
      )}
    </div>
  );
}

function InflammationIndexCalc() {
  const [data, setData] = useState({ hsCRP: undefined as number | undefined, exerciseFrequency: 3, sleepHours: 7, stressLevel: 5, processedFoodFrequency: 5, smokingStatus: "never" as "never" | "former" | "current", alcoholPerWeek: 3 });
  const [result, setResult] = useState<ReturnType<typeof calculateInflammationIndex> | null>(null);

  return (
    <div className="space-y-5">
      <NumberInput label="hsCRP (optional)" value={data.hsCRP || 0} onChange={(v) => setData({ ...data, hsCRP: v || undefined })} unit="mg/L" step={0.1} />
      <div className="grid grid-cols-2 gap-4">
        <NumberInput label="Exercise" value={data.exerciseFrequency} onChange={(v) => setData({ ...data, exerciseFrequency: v })} unit="days/week" />
        <NumberInput label="Sleep" value={data.sleepHours} onChange={(v) => setData({ ...data, sleepHours: v })} unit="hours/night" />
        <NumberInput label="Stress Level" value={data.stressLevel} onChange={(v) => setData({ ...data, stressLevel: Math.min(10, v) })} unit="1-10" />
        <NumberInput label="Processed Food" value={data.processedFoodFrequency} onChange={(v) => setData({ ...data, processedFoodFrequency: v })} unit="times/week" />
        <NumberInput label="Alcohol" value={data.alcoholPerWeek} onChange={(v) => setData({ ...data, alcoholPerWeek: v })} unit="drinks/week" />
        <div>
          <label className="font-mono text-[8px] tracking-[0.2em] uppercase text-spring block mb-2">Smoking</label>
          <select value={data.smokingStatus} onChange={(e) => setData({ ...data, smokingStatus: e.target.value as "never" | "former" | "current" })} className="w-full px-4 py-3 rounded-xl bg-white/[0.02] border border-border focus:border-spring/30 focus:outline-none text-cream text-sm transition-colors">
            <option value="never" className="bg-deep">Never</option>
            <option value="former" className="bg-deep">Former</option>
            <option value="current" className="bg-deep">Current</option>
          </select>
        </div>
      </div>
      <button onClick={() => setResult(calculateInflammationIndex(data))} className="w-full py-3 bg-teal hover:bg-teal/90 text-deep font-semibold text-sm rounded-xl transition-colors">
        Calculate Index
      </button>
      {result && (
        <div className="space-y-3">
          <ResultCard title="Inflammation Index" value={`${result.index} — ${result.level}`} description={result.recommendation} />
          {result.contributors.length > 0 && (
            <div className="p-4 rounded-xl bg-white/[0.02] border border-border">
              <span className="font-mono text-[7px] tracking-[0.2em] uppercase text-spring block mb-2">Contributors</span>
              <ul className="space-y-1.5">
                {result.contributors.map((c, i) => (
                  <li key={i} className="text-xs text-ink-muted flex items-start gap-2">
                    <span className="text-rose">→</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const calculatorComponents: Record<string, () => React.JSX.Element> = {
  "metabolic-age": MetabolicAgeCalc,
  "bmi-decoder": BMIDecoderCalc,
  "hormonal-screener": HormonalScreenerCalc,
  "glp1-screen": GLP1ScreenCalc,
  "nishkriti-score": NishkritiScoreCalc,
  "inflammation-index": InflammationIndexCalc,
};

export default function CalculatorPage() {
  const { calculator } = useParams<{ calculator: string }>();
  const meta = calculatorMeta[calculator];
  const CalcComponent = calculatorComponents[calculator];

  if (!meta || !CalcComponent) {
    return (
      <div className="max-w-7xl mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-2xl text-white">Calculator not found</h1>
        <Link href="/free-tools" className="text-spring text-sm mt-4 inline-block">← Back to Free Tools</Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-5 py-20">
      <Link href="/free-tools" className="font-mono text-[8px] tracking-[0.15em] uppercase text-spring/60 hover:text-spring transition-colors">
        ← Free Tools
      </Link>
      <h1 className="font-display text-[clamp(22px,3vw,32px)] font-semibold text-white mt-4">{meta.name}</h1>
      <p className="text-sm text-ink-muted mt-2 mb-8">{meta.description}</p>

      <CalcComponent />

      <div className="mt-10 p-4 rounded-xl bg-white/[0.01] border border-border">
        <p className="font-mono text-[7px] tracking-[0.1em] text-ink-faint leading-relaxed">
          This is a screening tool, not a diagnosis. All results should be reviewed with a qualified physician.
          For a comprehensive assessment, book a Deep Dive consultation.
        </p>
      </div>
    </div>
  );
}
