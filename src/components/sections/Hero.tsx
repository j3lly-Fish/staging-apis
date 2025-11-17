"use client";

import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToDemo = () => {
    const element = document.getElementById("demo");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
      {/* Background with hexagonal pattern - loading skeleton */}
      <div className="absolute inset-0 bg-gradient-to-b from-graphite via-graphite to-slate/20">
        <div className="absolute inset-0 opacity-10">
          {/* TODO: Unicorn Studio animation integration */}
          {/* Placeholder hexagonal pattern */}
          <div className="h-full w-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFC445' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          From Raw to{" "}
          <span className="text-honeyGold">Reliable</span> — Data You Can Trust
        </h1>
        <p className="text-lg sm:text-xl text-offWhite/80 mb-8 max-w-3xl mx-auto">
          Turning messy data into meaningful intelligence — securely and at scale.
        </p>
        <Button size="lg" onClick={scrollToDemo} className="text-lg">
          Book a Demo
        </Button>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-apiTeal" />
        </div>
      </div>
    </section>
  );
}
