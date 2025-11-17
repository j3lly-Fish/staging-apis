"use client";

import { BarChart3, Shield, Users, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: BarChart3,
    title: "Real-time Analytics Dashboard",
    description:
      "Track annotation progress, quality metrics, and team performance in real-time with comprehensive analytics.",
  },
  {
    icon: Shield,
    title: "Integration Data Compliance",
    description:
      "Enterprise-grade security and certification management across all integrations with automated compliance monitoring.",
  },
  {
    icon: Users,
    title: "Collaborative Workspaces",
    description:
      "Team-based annotation workflows with role-based access and review processes for seamless collaboration.",
  },
  {
    icon: Code,
    title: "API Access",
    description:
      "Programmatic integration with your ML pipelines via REST API and SDKs for complete automation.",
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-16 sm:py-24 bg-graphite" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Built for AI/ML Teams
          </h2>
          <p className="text-lg text-offWhite/70 max-w-2xl mx-auto">
            Everything you need to transform raw data into reliable intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg hover:shadow-apiTeal/10 transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="mb-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-apiTeal/20 group-hover:bg-honeyGold/20 transition-colors duration-300">
                      <feature.icon className="h-8 w-8 text-apiTeal group-hover:text-honeyGold transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-offWhite/70 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
