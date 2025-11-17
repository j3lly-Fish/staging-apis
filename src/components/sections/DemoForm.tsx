"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, Loader2 } from "lucide-react";
import { demoFormSchema, type DemoFormData } from "@/lib/schemas/demo-form";

export default function DemoForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DemoFormData>({
    resolver: zodResolver(demoFormSchema),
  });

  const onSubmit = async (data: DemoFormData) => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to submit form");
      }

      setIsSuccess(true);
      reset();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "An unexpected error occurred"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="demo" className="py-16 sm:py-24 bg-graphite">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-slate/80 backdrop-blur">
            <CardContent className="p-12 text-center">
              <CheckCircle className="h-16 w-16 text-pistachio mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-3">Thanks! We'll be in touch within 24 hours.</h3>
              <p className="text-offWhite/70 mb-6">Check your email for confirmation</p>
              <Button
                variant="outline"
                onClick={() => setIsSuccess(false)}
                className="text-sm"
              >
                Submit another request
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="py-16 sm:py-24 bg-graphite">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Ready to Transform Your Data?
          </h2>
          <p className="text-lg text-offWhite/70">
            Book a demo to see how APIS can accelerate your AI development
          </p>
        </div>

        <Card className="bg-slate/80 backdrop-blur">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Company Name */}
              <div>
                <Label htmlFor="companyName" className="text-base mb-2 block">
                  Company Name <span className="text-amber">*</span>
                </Label>
                <Input
                  id="companyName"
                  {...register("companyName")}
                  placeholder="Your Company Name"
                  className={errors.companyName ? "border-amber" : ""}
                />
                {errors.companyName && (
                  <p className="text-amber text-sm mt-1">{errors.companyName.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <Label htmlFor="email" className="text-base mb-2 block">
                  Email <span className="text-amber">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="your.email@company.com"
                  className={errors.email ? "border-amber" : ""}
                />
                {errors.email && (
                  <p className="text-amber text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Phone (Optional) */}
              <div>
                <Label htmlFor="phone" className="text-base mb-2 block">
                  Phone <span className="text-offWhite/50 text-sm">(Optional)</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  {...register("phone")}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              {/* Company Info */}
              <div>
                <Label htmlFor="companyInfo" className="text-base mb-2 block">
                  Tell us about your data annotation needs{" "}
                  <span className="text-offWhite/50 text-sm">(Optional)</span>
                </Label>
                <Textarea
                  id="companyInfo"
                  {...register("companyInfo")}
                  placeholder="Tell us about your data annotation needs..."
                  rows={4}
                  className={errors.companyInfo ? "border-amber" : ""}
                />
                {errors.companyInfo && (
                  <p className="text-amber text-sm mt-1">{errors.companyInfo.message}</p>
                )}
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div className="bg-amber/10 border border-amber rounded-md p-4">
                  <p className="text-amber text-sm">{errorMessage}</p>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Book a Demo"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
