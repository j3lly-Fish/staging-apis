"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const tiers = [
  {
    name: "TURBO",
    tagline: "Upload and go. Instant labeling, no red tape.",
    features: [
      "Instant labeling for simple tasks",
      "Preset data types (CSV, Image, Video)",
      "Fast turnaround within SLAs",
      "Perfect for rapid prototyping",
    ],
    color: "honeyGold",
  },
  {
    name: "REFINERY",
    tagline: "Quality-controlled, evaluated, and governed data pipelines.",
    features: [
      "95% accuracy guarantee with QA",
      "Flag labels for review anytime",
      "3 evaluation metrics before/after",
      "Any dataset type supported",
    ],
    color: "apiTeal",
    popular: true,
  },
  {
    name: "GATEWAY",
    tagline: "Enterprise-grade compliance and security, connected to your infrastructure.",
    features: [
      "Compliance consulting included",
      "Snowflake, Vertex AI, Databricks integrations",
      "Dedicated account manager (Beekeeper)",
      "Continuous import/export workflows",
    ],
    color: "pistachio",
  },
  {
    name: "HIVEMIND",
    tagline: "Continuous learning. Automated evaluation and retraining.",
    features: [
      "Fully integrated into model endpoints",
      "Automatic retraining and evaluation",
      "Virtual MLOps outsourcing",
      "Long-term partnership (5+ year contracts)",
    ],
    color: "honeyGold",
    premium: true,
  },
];

export default function ProductTiers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="py-16 sm:py-24 bg-gradient-to-b from-graphite to-slate/20" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Solutions for Every Stage
          </h2>
          <p className="text-lg text-offWhite/70 max-w-2xl mx-auto">
            From rapid prototyping to enterprise-scale MLOps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`h-full hover:scale-105 transition-all duration-300 relative ${
                tier.popular ? 'ring-2 ring-apiTeal' : ''
              }`}>
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-apiTeal text-white px-4 py-1 rounded-full text-xs font-semibold">
                    POPULAR
                  </div>
                )}
                {tier.premium && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-honeyGold text-graphite px-4 py-1 rounded-full text-xs font-semibold">
                    PREMIUM
                  </div>
                )}
                <CardHeader className={`border-t-4 border-${tier.color}`}>
                  <div className="text-sm font-bold text-honeyGold mb-2">{tier.name}</div>
                  <CardTitle className="text-lg leading-tight">{tier.tagline}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-pistachio flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-offWhite/80">{feature}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
