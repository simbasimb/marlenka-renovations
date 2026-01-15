"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bath,
  ChefHat,
  Grid3X3,
  Waves,
  ArrowRight,
  ArrowLeft,
  Check,
  Upload,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const projectTypes = [
  {
    id: "bathroom",
    icon: Bath,
    title: "Bathroom Renovation",
    description: "Complete or partial bathroom transformations",
  },
  {
    id: "kitchen",
    icon: ChefHat,
    title: "Kitchen Tiling",
    description: "Backsplashes, floors, and countertop areas",
  },
  {
    id: "floor",
    icon: Grid3X3,
    title: "Floor Tiling",
    description: "Any room flooring installation",
  },
  {
    id: "outdoor",
    icon: Waves,
    title: "Pool & Outdoor",
    description: "Pools, jacuzzis, patios, and saunas",
  },
];

const scopeOptions = [
  { id: "full", label: "Full renovation (including demolition)" },
  { id: "partial", label: "Partial renovation (keep some existing)" },
  { id: "tile-only", label: "Tile installation only (surface ready)" },
];

const timelineOptions = [
  { id: "asap", label: "As soon as possible" },
  { id: "1-month", label: "Within 1 month" },
  { id: "1-3-months", label: "1-3 months" },
  { id: "flexible", label: "Flexible / Planning ahead" },
];

const steps = [
  { id: 1, title: "Project Type" },
  { id: 2, title: "Details" },
  { id: 3, title: "Contact" },
  { id: 4, title: "Confirm" },
];

export default function QuotePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    projectType: "",
    scope: "",
    dimensions: "",
    timeline: "",
    demolitionNeeded: false,
    waterproofingNeeded: false,
    description: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    preferredContact: "email",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.projectType !== "";
      case 2:
        return formData.scope !== "" && formData.timeline !== "";
      case 3:
        return (
          formData.name !== "" &&
          formData.email !== "" &&
          formData.phone !== ""
        );
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // TODO: Submit to API / send email via Resend
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="min-h-screen pt-32 pb-20 bg-background">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto text-center"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-foreground font-serif">
              Thank You!
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Your quote request has been submitted successfully. We&apos;ll
              review your project details and get back to you within 24 hours
              with a detailed estimate.
            </p>
            <div className="mt-8 p-6 bg-secondary/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Want to discuss your project sooner?
              </p>
              <a
                href="tel:+16045550123"
                className="mt-2 inline-block text-[#b8860b] font-medium hover:underline"
              >
                Call us at (604) 555-0123
              </a>
            </div>
            <Button
              className="mt-8 bg-[#b8860b] hover:bg-[#8b6914] text-white"
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
                setFormData({
                  projectType: "",
                  scope: "",
                  dimensions: "",
                  timeline: "",
                  demolitionNeeded: false,
                  waterproofingNeeded: false,
                  description: "",
                  name: "",
                  email: "",
                  phone: "",
                  address: "",
                  preferredContact: "email",
                });
              }}
            >
              Submit Another Request
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen pt-32 pb-20 bg-background">
      <div className="luxury-container">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#b8860b] text-sm font-medium tracking-[0.2em] uppercase"
          >
            Free Estimate
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-foreground font-serif"
          >
            Get Your Quote
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-muted-foreground max-w-xl mx-auto"
          >
            Tell us about your project and receive a detailed estimate within 24
            hours.
          </motion.p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex-1 relative">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                      currentStep > step.id
                        ? "bg-[#b8860b] text-white"
                        : currentStep === step.id
                        ? "bg-[#b8860b] text-white"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={cn(
                      "mt-2 text-xs font-medium hidden sm:block",
                      currentStep >= step.id
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "absolute top-5 left-[55%] w-[90%] h-0.5",
                      currentStep > step.id ? "bg-[#b8860b]" : "bg-secondary"
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Steps */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Step 1: Project Type */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-serif text-foreground">
                  What type of project do you have?
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {projectTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => updateFormData("projectType", type.id)}
                      className={cn(
                        "p-6 rounded-lg border-2 text-left transition-all",
                        formData.projectType === type.id
                          ? "border-[#b8860b] bg-[#b8860b]/5"
                          : "border-border hover:border-[#b8860b]/50"
                      )}
                    >
                      <type.icon
                        className={cn(
                          "h-8 w-8 mb-3",
                          formData.projectType === type.id
                            ? "text-[#b8860b]"
                            : "text-muted-foreground"
                        )}
                      />
                      <h3 className="font-medium text-foreground">
                        {type.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {type.description}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Details */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-xl font-serif text-foreground mb-4">
                    What&apos;s the scope of your project?
                  </h2>
                  <div className="space-y-3">
                    {scopeOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => updateFormData("scope", option.id)}
                        className={cn(
                          "w-full p-4 rounded-lg border-2 text-left transition-all",
                          formData.scope === option.id
                            ? "border-[#b8860b] bg-[#b8860b]/5"
                            : "border-border hover:border-[#b8860b]/50"
                        )}
                      >
                        <span className="font-medium text-foreground">
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-serif text-foreground mb-4">
                    When do you want to start?
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {timelineOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => updateFormData("timeline", option.id)}
                        className={cn(
                          "p-4 rounded-lg border-2 text-left transition-all",
                          formData.timeline === option.id
                            ? "border-[#b8860b] bg-[#b8860b]/5"
                            : "border-border hover:border-[#b8860b]/50"
                        )}
                      >
                        <span className="font-medium text-foreground">
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="dimensions">
                    Approximate dimensions (optional)
                  </Label>
                  <Input
                    id="dimensions"
                    value={formData.dimensions}
                    onChange={(e) =>
                      updateFormData("dimensions", e.target.value)
                    }
                    placeholder="e.g., 10ft x 8ft bathroom"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="description">
                    Additional details (optional)
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      updateFormData("description", e.target.value)
                    }
                    placeholder="Tell us more about your vision, specific tile preferences, or any concerns..."
                    rows={4}
                    className="mt-2"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 3: Contact */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-serif text-foreground">
                  Your Contact Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                      placeholder="John Smith"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      placeholder="(604) 555-0123"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Project Address (optional)</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => updateFormData("address", e.target.value)}
                    placeholder="123 Main St, Vancouver, BC"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirm */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-serif text-foreground">
                  Review Your Request
                </h2>
                <div className="bg-secondary/30 rounded-lg p-6 space-y-4">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Project Type</span>
                    <span className="font-medium text-foreground capitalize">
                      {formData.projectType.replace("-", " ")}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Scope</span>
                    <span className="font-medium text-foreground">
                      {scopeOptions.find((s) => s.id === formData.scope)?.label}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Timeline</span>
                    <span className="font-medium text-foreground">
                      {
                        timelineOptions.find((t) => t.id === formData.timeline)
                          ?.label
                      }
                    </span>
                  </div>
                  {formData.dimensions && (
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Dimensions</span>
                      <span className="font-medium text-foreground">
                        {formData.dimensions}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium text-foreground">
                      {formData.name}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium text-foreground">
                      {formData.email}
                    </span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Phone</span>
                    <span className="font-medium text-foreground">
                      {formData.phone}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  By submitting this request, you agree to be contacted by our
                  team regarding your project. We&apos;ll reach out within 24
                  hours with your detailed estimate.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12">
            <Button
              variant="outline"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              disabled={currentStep === 1}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={() => setCurrentStep((prev) => prev + 1)}
                disabled={!canProceed()}
                className="gap-2 bg-[#b8860b] hover:bg-[#8b6914] text-white"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="gap-2 bg-[#b8860b] hover:bg-[#8b6914] text-white"
              >
                {isSubmitting ? "Submitting..." : "Submit Request"}
                {!isSubmitting && <Check className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
