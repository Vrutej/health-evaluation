"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import RiskResult from "./RiskResult";

// ✅ Define Zod Schema for validation
const RiskSchema = z.object({
  smoking: z.string().nonempty("Please select smoking habit."),
  alcohol: z.string().nonempty("Please select alcohol consumption."),
  exercise: z.string().nonempty("Please select exercise frequency."),
  diet: z.string().nonempty("Please select diet type."),
  stress: z.string().nonempty("Please select stress level."),
  sleep: z.string().nonempty("Please select sleep duration."),
  age: z.string().nonempty("Please select age group."),
});

export type RiskData = z.infer<typeof RiskSchema>;

type RiskOption = {
  label: string;
  name: keyof RiskData;
  options: string[];
  display?: Record<string, string>;
};

const RISK_OPTIONS: RiskOption[] = [
  {
    label: "Smoking Habit",
    name: "smoking",
    options: ["no", "yes"],
    display: { no: "No", yes: "Yes" },
  },
  {
    label: "Alcohol Consumption",
    name: "alcohol",
    options: ["no", "yes"],
    display: { no: "No", yes: "Yes" },
  },
  {
    label: "Exercise Frequency",
    name: "exercise",
    options: ["high", "moderate", "low"],
    display: { high: "Daily", moderate: "Weekly", low: "Rarely/Never" },
  },
  {
    label: "Diet Type",
    name: "diet",
    options: ["healthy", "junk"],
    display: {
      healthy: "Healthy (fruits, less sugar)",
      junk: "Mostly junk food",
    },
  },
  {
    label: "Stress Level",
    name: "stress",
    options: ["low", "moderate", "high"],
  },
  {
    label: "Sleep Duration",
    name: "sleep",
    options: ["7-8", "5-6", "<5"],
    display: { "7-8": "7-8 hrs", "5-6": "5-6 hrs", "<5": "< 5 hrs" },
  },
  {
    label: "Age Group",
    name: "age",
    options: ["18-25", "26-35", "36-45"],
  },
];

type RiskScore = {
  risk: "Low" | "Moderate" | "High";
  points: number;
};

// ✅ Risk Calculation Logic
const calculateRisk = (data: RiskData): RiskScore => {
  let points = 0;
  if (data.smoking === "yes") points += 2;
  if (data.alcohol === "yes") points += 1;
  if (data.exercise === "low") points += 2;
  if (data.diet === "junk") points += 2;
  if (data.stress === "high") points += 2;
  if (data.sleep === "<5") points += 2;
  if (data.age === "26-35") points += 1;
  if (data.age === "36-45") points += 2;

  let risk: RiskScore["risk"] = "Low";
  if (points >= 6) risk = "High";
  else if (points >= 3) risk = "Moderate";

  return { risk, points };
};

export default function RiskForm() {
  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RiskData>({
    resolver: zodResolver(RiskSchema),
    defaultValues: {
      smoking: "",
      alcohol: "",
      exercise: "",
      diet: "",
      stress: "",
      sleep: "",
      age: "",
    },
  });

  const [form, setForm] = useState<RiskData | null>(null);
  const [score, setScore] = useState<RiskScore | null>(null);

  const onSubmit = (data: RiskData) => {
    setForm(data);
    setScore(calculateRisk(data));
  };

  return (
    <Card className="max-w-3xl mx-auto mt-10 shadow-lg mb-5">
      <CardHeader>
        <CardTitle className="text-2xl font-extrabold text-red-600 text-center">
          Heart Risk Evaluation Test
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {RISK_OPTIONS.map((field) => (
            <div key={String(field.name)} className="flex flex-col">
              <Label
                htmlFor={String(field.name)}
                className="mb-2 font-semibold"
              >
                {field.label}
              </Label>
              <Select
                onValueChange={(val) => setValue(field.name, val, { shouldValidate: true })}
              >
                <SelectTrigger
                  id={String(field.name)}
                  className={cn(
                    "w-full",
                    errors[field.name] && "border-red-500 focus:ring-red-500"
                  )}
                >
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {field.options.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {field.display?.[opt] ?? opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors[field.name] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}

          <div className="md:col-span-2 flex justify-center mt-4">
            <Button
              type="submit"
              className="hover:cursor-pointer bg-blue-600 hover:bg-blue-700"
            >
              Evaluate Risk
            </Button>
          </div>
        </form>

        {score && form && <RiskResult score={score} data={form} />}
      </CardContent>
    </Card>
  );
}
