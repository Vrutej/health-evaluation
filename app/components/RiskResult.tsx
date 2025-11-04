"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

type RiskScore = {
  risk: "Low" | "Moderate" | "High";
  points: number;
};

type RiskData = {
  smoking: string;
  alcohol: string;
  exercise: string;
  diet: string;
  stress: string;
  sleep: string;
  age: string;
};

function getTips(data: RiskData): string[] {
  const tips: string[] = [];
  if (data.stress === "high")
    tips.push("Try meditation and mindfulness daily.");
  if (data.exercise === "low")
    tips.push("Start with moderate walking/exercise.");
  if (data.diet === "junk")
    tips.push("Switch to more fruits and cut down junk food.");
  if (data.smoking === "yes")
    tips.push("Consider quitting smoking for better heart health.");
  if (data.alcohol === "yes") tips.push("Reduce alcohol consumption.");
  if (data.sleep === "<5") tips.push("Aim for at least 7 hours of sleep.");
  return tips;
}

export default function RiskResult({
  score,
  data,
}: {
  score: RiskScore;
  data: RiskData;
}) {
  const colorClass =
    score.risk === "Low"
      ? "text-green-600 border-green-300"
      : score.risk === "Moderate"
      ? "text-yellow-600 border-yellow-300"
      : "text-red-600 border-red-300";

  const icon =
    score.risk === "Low" ? "🟢" : score.risk === "Moderate" ? "🟡" : "🔴";
  const tips = getTips(data);

  return (
    <Card className="mt-8 bg-muted/30 border shadow-sm">
      <CardHeader>
        <CardTitle className="text-center text-lg font-bold flex items-center justify-center gap-2">
          <span className={colorClass}>
            {icon} Risk Level: {score.risk}
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <Alert className="bg-background border shadow-sm">
          <AlertTitle className="font-semibold">Points Scored</AlertTitle>
          <AlertDescription>
            <span className="font-bold">{score.points}</span> (Higher points =
            higher heart risk)
          </AlertDescription>
        </Alert>

        {tips.length > 0 && (
          <>
            <Separator />
            <div>
              <h3 className="font-semibold mb-2 text-sm text-muted-foreground">
                Personalized Tips:
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {tips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
