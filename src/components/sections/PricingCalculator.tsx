"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { dataTypes, tiers, type Tier } from "@/config/data-types";
import { calculatePrice, formatPrice } from "@/lib/pricing-calculator";

export default function PricingCalculator() {
  const [selectedTier, setSelectedTier] = useState<Tier>("Turbo");
  const [selectedDataType, setSelectedDataType] = useState(dataTypes[0]);
  const [volume, setVolume] = useState(10000);

  const price = calculatePrice(selectedTier, selectedDataType.price, volume);
  const showDisclaimer = selectedTier !== "Turbo";

  const scrollToDemo = () => {
    const element = document.getElementById("demo");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleVolumeChange = (value: string) => {
    const numValue = parseInt(value) || 0;
    setVolume(Math.min(Math.max(0, numValue), 500000));
  };

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-gradient-to-b from-slate/20 to-graphite">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Transparent Pricing for Every Stage of{" "}
            <span className="text-honeyGold">AI Development</span>
          </h2>
          <p className="text-lg text-offWhite/70 max-w-2xl mx-auto">
            Whether you're an enterprise or a startup, APIS makes quality measurable — and pricing
            predictable.
          </p>
        </div>

        <Card className="bg-slate/80 backdrop-blur">
          <CardContent className="p-8 space-y-8">
            {/* Tier Selection */}
            <div>
              <Label className="text-lg mb-4 block">Select Tier</Label>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {tiers.map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setSelectedTier(tier)}
                    className={`px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                      selectedTier === tier
                        ? "bg-honeyGold text-graphite"
                        : "bg-graphite text-offWhite hover:bg-graphite/70"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            {/* Data Type Selection */}
            <div>
              <Label className="text-lg mb-4 block">Data Type</Label>
              <div className="grid grid-cols-3 gap-3">
                {dataTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedDataType(type)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      selectedDataType.value === type.value
                        ? "bg-apiTeal text-white"
                        : "bg-graphite text-offWhite hover:bg-graphite/70"
                    }`}
                  >
                    {type.label}
                    <div className="text-xs opacity-70 mt-1">${type.price}/item</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Volume Input */}
            <div>
              <Label className="text-lg mb-4 block">
                Volume (items per month)
              </Label>
              <Input
                type="number"
                min="0"
                max="500000"
                value={volume}
                onChange={(e) => handleVolumeChange(e.target.value)}
                className="text-lg h-14"
              />
              <input
                type="range"
                min="0"
                max="500000"
                step="1000"
                value={volume}
                onChange={(e) => setVolume(parseInt(e.target.value))}
                className="w-full mt-4 accent-honeyGold"
              />
            </div>

            {/* Price Display */}
            <div className="pt-6 border-t border-slate/50">
              <div className="text-center">
                <div className="text-sm text-offWhite/60 mb-2">Estimated Monthly Cost</div>
                {typeof price === "string" ? (
                  <Button size="lg" onClick={scrollToDemo} className="text-2xl h-auto py-4 px-8">
                    {price}
                  </Button>
                ) : (
                  <div className="text-4xl sm:text-5xl font-bold text-honeyGold">
                    {formatPrice(price)}
                  </div>
                )}
                {showDisclaimer && typeof price !== "string" && (
                  <p className="text-xs text-offWhite/60 mt-4">
                    Final prices may vary depending on project scope.
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
