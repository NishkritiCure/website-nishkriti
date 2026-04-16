// Pure calculator logic — no side effects, no UI

export function calculateMetabolicAge(input: {
  age: number;
  weight: number;
  height: number;
  waistCircumference: number;
  fastingGlucose: number;
  systolicBP: number;
  exerciseHoursPerWeek: number;
}): { metabolicAge: number; delta: number; interpretation: string } {
  const { age, weight, height, waistCircumference, fastingGlucose, systolicBP, exerciseHoursPerWeek } = input;
  const bmi = weight / ((height / 100) ** 2);

  let modifier = 0;
  if (bmi > 30) modifier += 5;
  else if (bmi > 25) modifier += 2;
  else if (bmi < 18.5) modifier += 1;

  if (waistCircumference > 102) modifier += 4;
  else if (waistCircumference > 88) modifier += 2;

  if (fastingGlucose > 126) modifier += 5;
  else if (fastingGlucose > 100) modifier += 2;

  if (systolicBP > 140) modifier += 3;
  else if (systolicBP > 120) modifier += 1;

  modifier -= Math.min(exerciseHoursPerWeek * 0.5, 3);

  const metabolicAge = Math.round(age + modifier);
  const delta = metabolicAge - age;
  const interpretation = delta <= -2
    ? "Excellent — your metabolic health is significantly better than your chronological age."
    : delta <= 0
    ? "Good — your metabolic markers are at or better than expected for your age."
    : delta <= 5
    ? "Moderate — some metabolic markers suggest room for improvement."
    : "Elevated — your metabolic health indicates accelerated biological aging. A physician-supervised protocol can help reverse this.";

  return { metabolicAge, delta, interpretation };
}

export function decodeBMI(input: {
  weight: number;
  height: number;
  waistCircumference: number;
  age: number;
}): { bmi: number; category: string; metabolicRisk: string; recommendation: string } {
  const { weight, height, waistCircumference, age } = input;
  const bmi = Math.round((weight / ((height / 100) ** 2)) * 10) / 10;

  const category = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";

  let metabolicRisk = "Low";
  if (bmi > 25 && waistCircumference > 88) metabolicRisk = "Moderate";
  if (bmi > 30 && waistCircumference > 102) metabolicRisk = "High";
  if (bmi > 35) metabolicRisk = "Very High";
  if (age > 45 && bmi > 27) metabolicRisk = metabolicRisk === "Low" ? "Moderate" : metabolicRisk;

  const recommendation = metabolicRisk === "Low" || metabolicRisk === "Moderate"
    ? "Consider a preventive health assessment to optimize your metabolic markers."
    : "A comprehensive biomarker panel and physician consultation is recommended to assess metabolic risk and build a reversal protocol.";

  return { bmi, category, metabolicRisk, recommendation };
}

export function screenHormonal(input: {
  age: number;
  sex: "male" | "female";
  fatigue: boolean;
  weightChange: boolean;
  moodChanges: boolean;
  irregularPeriods: boolean;
  hairLoss: boolean;
  coldIntolerance: boolean;
  acne: boolean;
}): { riskScore: number; riskLevel: string; flaggedAreas: string[]; recommendation: string } {
  const flags: string[] = [];
  let score = 0;

  if (input.fatigue) { score += 2; flags.push("Fatigue — may indicate thyroid or adrenal dysfunction"); }
  if (input.weightChange) { score += 2; flags.push("Unexplained weight change — hormonal or metabolic"); }
  if (input.moodChanges) { score += 1; flags.push("Mood changes — cortisol, thyroid, or sex hormone related"); }
  if (input.irregularPeriods && input.sex === "female") { score += 3; flags.push("Irregular periods — PCOS or thyroid screening indicated"); }
  if (input.hairLoss) { score += 2; flags.push("Hair loss — thyroid, iron, or androgen assessment needed"); }
  if (input.coldIntolerance) { score += 2; flags.push("Cold intolerance — thyroid panel recommended"); }
  if (input.acne && input.age > 25) { score += 2; flags.push("Adult acne — androgen and insulin screening indicated"); }

  const riskLevel = score <= 2 ? "Low" : score <= 5 ? "Moderate" : "High";
  const recommendation = riskLevel === "High"
    ? "Multiple hormonal risk factors detected. A comprehensive hormonal panel (thyroid, sex hormones, cortisol, insulin) with physician review is strongly recommended."
    : riskLevel === "Moderate"
    ? "Some hormonal risk indicators present. Consider a targeted screening panel."
    : "Low hormonal risk based on current symptoms. Routine screening recommended.";

  return { riskScore: score, riskLevel, flaggedAreas: flags, recommendation };
}

export function screenGLP1(input: {
  bmi: number;
  hasType2Diabetes: boolean;
  hba1c?: number;
  priorWeightLossAttempts: number;
  comorbidities: string[];
}): { eligible: boolean; score: number; reasoning: string[] } {
  const reasons: string[] = [];
  let score = 0;

  if (input.bmi >= 30) { score += 3; reasons.push("BMI ≥ 30 — meets primary eligibility criterion"); }
  else if (input.bmi >= 27) { score += 2; reasons.push("BMI 27-30 — may qualify with comorbidities"); }

  if (input.hasType2Diabetes) { score += 3; reasons.push("Type 2 diabetes — GLP-1 RAs have demonstrated glycemic benefit"); }
  if (input.hba1c && input.hba1c > 7) { score += 1; reasons.push("HbA1c > 7% — additional glycemic management indicated"); }
  if (input.priorWeightLossAttempts >= 2) { score += 1; reasons.push("Prior weight loss attempts — indicates need for pharmacological intervention"); }
  if (input.comorbidities.length > 0) { score += 1; reasons.push(`Comorbidities: ${input.comorbidities.join(", ")}`); }

  return {
    eligible: score >= 4,
    score,
    reasoning: reasons.length > 0 ? reasons : ["Insufficient criteria — GLP-1 RA therapy may not be indicated at this time."],
  };
}

export function calculateNishkritiScore(input: {
  metabolicScore: number; // 0-10
  hormonalScore: number;
  inflammatoryScore: number;
  nutritionalScore: number;
  sleepScore: number;
  fitnessScore: number;
}): { total: number; grade: string; weakest: string; recommendation: string } {
  const scores = [
    { name: "Metabolic", value: input.metabolicScore },
    { name: "Hormonal", value: input.hormonalScore },
    { name: "Inflammatory", value: input.inflammatoryScore },
    { name: "Nutritional", value: input.nutritionalScore },
    { name: "Sleep", value: input.sleepScore },
    { name: "Fitness", value: input.fitnessScore },
  ];

  const total = Math.round(scores.reduce((sum, s) => sum + s.value, 0) / 6 * 10) / 10;
  const weakest = scores.reduce((min, s) => s.value < min.value ? s : min).name;

  const grade = total >= 8 ? "A" : total >= 6 ? "B" : total >= 4 ? "C" : "D";
  const recommendation = grade === "A"
    ? "Excellent overall health. Focus on optimization and longevity protocols."
    : grade === "B"
    ? `Good foundation. Your ${weakest.toLowerCase()} domain could benefit from targeted intervention.`
    : `Multiple areas need attention, particularly ${weakest.toLowerCase()}. A comprehensive physician-reviewed protocol is recommended.`;

  return { total, grade, weakest, recommendation };
}

export function calculateInflammationIndex(input: {
  hsCRP?: number;
  exerciseFrequency: number; // days per week
  sleepHours: number;
  stressLevel: number; // 1-10
  processedFoodFrequency: number; // times per week
  smokingStatus: "never" | "former" | "current";
  alcoholPerWeek: number;
}): { index: number; level: string; contributors: string[]; recommendation: string } {
  let index = 0;
  const contributors: string[] = [];

  if (input.hsCRP) {
    if (input.hsCRP > 3) { index += 4; contributors.push("hsCRP > 3 mg/L — active inflammation"); }
    else if (input.hsCRP > 1) { index += 2; contributors.push("hsCRP 1-3 mg/L — moderate inflammation"); }
  }

  if (input.exerciseFrequency < 2) { index += 2; contributors.push("Low physical activity"); }
  if (input.sleepHours < 6) { index += 2; contributors.push("Sleep deficit"); }
  else if (input.sleepHours < 7) { index += 1; contributors.push("Suboptimal sleep"); }

  if (input.stressLevel > 7) { index += 2; contributors.push("High chronic stress"); }
  else if (input.stressLevel > 5) { index += 1; contributors.push("Moderate stress"); }

  if (input.processedFoodFrequency > 10) { index += 2; contributors.push("High processed food intake"); }
  else if (input.processedFoodFrequency > 5) { index += 1; contributors.push("Moderate processed food intake"); }

  if (input.smokingStatus === "current") { index += 3; contributors.push("Active smoking"); }
  else if (input.smokingStatus === "former") { index += 1; contributors.push("Former smoking — residual risk"); }

  if (input.alcoholPerWeek > 14) { index += 2; contributors.push("Excessive alcohol consumption"); }
  else if (input.alcoholPerWeek > 7) { index += 1; contributors.push("Moderate alcohol consumption"); }

  const level = index <= 3 ? "Low" : index <= 7 ? "Moderate" : index <= 12 ? "High" : "Very High";
  const recommendation = level === "Low"
    ? "Low inflammation risk. Maintain current lifestyle and consider annual screening."
    : level === "Moderate"
    ? "Moderate inflammation indicators. Targeted lifestyle modifications and biomarker monitoring recommended."
    : "Elevated systemic inflammation risk. Comprehensive inflammatory panel and physician-supervised anti-inflammatory protocol recommended.";

  return { index, level, contributors, recommendation };
}
