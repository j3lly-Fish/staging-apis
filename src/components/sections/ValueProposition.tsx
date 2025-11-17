"use client";

import { Eye, Lock, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const valueProps = [
  {
    icon: Eye,
    title: "Complete Transparency",
    description:
      "Open pricing, clear data handling policies, and no hidden fees. You always know what you're getting.",
  },
  {
    icon: Lock,
    title: "Enterprise-Grade Compliance",
    description:
      "PCI-DSS and GDPR certified. Your data security and regulatory requirements are our priority.",
  },
  {
    icon: Star,
    title: "Expert-Curated Intelligence",
    description:
      "Professional annotators, not gig labor. Every dataset benefits from skilled, passionate humans.",
  },
];

export default function ValueProposition() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-slate/20 to-graphite" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valueProps.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="h-full hover:scale-105 transition-transform duration-300 border-apiTeal/20 hover:border-apiTeal/50">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-apiTeal/20">
                      <prop.icon className="h-7 w-7 text-apiTeal" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{prop.title}</h3>
                  <p className="text-offWhite/70 leading-relaxed">{prop.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
