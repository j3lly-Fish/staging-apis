"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

// Top 5 integrations
const topIntegrations = [
  { name: "Snowflake", logo: "❄️" },
  { name: "Vertex AI", logo: "🔷" },
  { name: "Databricks", logo: "🧱" },
  { name: "AWS SageMaker", logo: "☁️" },
  { name: "Azure ML", logo: "⚡" },
];

// Additional integrations
const additionalIntegrations = [
  { name: "PostgreSQL", logo: "🐘" },
  { name: "MongoDB", logo: "🍃" },
  { name: "BigQuery", logo: "📊" },
  { name: "Redshift", logo: "🔴" },
  { name: "TensorFlow", logo: "🔶" },
  { name: "PyTorch", logo: "🔥" },
  { name: "Hugging Face", logo: "🤗" },
  { name: "Airflow", logo: "🌊" },
  { name: "MLflow", logo: "📈" },
  { name: "Kubeflow", logo: "⎈" },
];

export default function Integrations() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-graphite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Integrates With Your Stack
          </h2>
          <p className="text-lg text-offWhite/70 max-w-2xl mx-auto">
            Connect seamlessly to your data infrastructure and ML platforms
          </p>
        </div>

        {/* Top 5 Integrations */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
          {topIntegrations.map((integration) => (
            <div
              key={integration.name}
              className="bg-slate rounded-lg p-6 flex flex-col items-center justify-center hover:bg-slate/80 hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-4xl mb-3 grayscale group-hover:grayscale-0 transition-all duration-300">
                {integration.logo}
              </div>
              <span className="text-sm font-medium text-center">{integration.name}</span>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mb-8">
          <Button
            variant="outline"
            onClick={() => setShowAll(!showAll)}
            className="group"
          >
            {showAll ? "Show Less" : "View All Integrations"}
            {showAll ? (
              <ChevronUp className="ml-2 h-4 w-4 group-hover:translate-y-[-2px] transition-transform" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4 group-hover:translate-y-[2px] transition-transform" />
            )}
          </Button>
        </div>

        {/* Additional Integrations (Expandable) */}
        {showAll && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-slideUp">
            {additionalIntegrations.map((integration) => (
              <div
                key={integration.name}
                className="bg-slate/50 rounded-lg p-4 flex flex-col items-center justify-center hover:bg-slate/80 hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                <div className="text-3xl mb-2 grayscale group-hover:grayscale-0 transition-all duration-300">
                  {integration.logo}
                </div>
                <span className="text-xs font-medium text-center text-offWhite/80">
                  {integration.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
