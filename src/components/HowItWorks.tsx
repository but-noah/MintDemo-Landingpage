import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Link2, Palette, DollarSign, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Paste Any URL",
    description:
      "Drop any website URL. Our AI scrapes the entire site, extracts knowledge, and builds your agent's brain in seconds.",
    visual: "url-input",
  },
  {
    number: "02",
    icon: Palette,
    title: "Customize Instantly",
    description:
      "Match your client's brand. Choose colors, set the personality, write the perfect prompt. Zero code required.",
    visual: "customizer",
  },
  {
    number: "03",
    icon: DollarSign,
    title: "Preview & Sell",
    description:
      "See it live on their actual website. Share the demo, wow your client, close the deal. Billing handled automatically.",
    visual: "preview",
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-mint-50/30 to-white" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-100 text-mint-700 text-sm font-medium mb-6">
            <span>Simple as 1-2-3</span>
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-slate-900 mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Go from zero to a live AI agent in under 60 seconds.
            No technical skills needed.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-mint-200 to-transparent -translate-y-1/2 z-0" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pt-4"
              >
                {/* Step Number - positioned outside the card */}
                <div className="absolute -top-0 left-8 px-4 py-1 bg-gradient-to-r from-mint-500 to-mint-400 rounded-full text-white text-sm font-bold z-10 shadow-lg">
                  Step {step.number}
                </div>

                <div className="bento-card p-8 h-full">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-mint-50 border border-mint-100 flex items-center justify-center mb-6 mt-4">
                    <step.icon className="w-7 h-7 text-mint-600" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Visual Preview */}
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 overflow-hidden">
                    {step.visual === "url-input" && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 p-3 bg-white rounded-lg border border-slate-200">
                          <Link2 className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-500">
                            https://your-client.com
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 rounded-full bg-mint-200 overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-mint-500 to-mint-400"
                              initial={{ width: "0%" }}
                              animate={isInView ? { width: "100%" } : {}}
                              transition={{ duration: 2, delay: 0.5 + index * 0.2 }}
                            />
                          </div>
                          <span className="text-xs text-mint-600 font-medium">
                            Analyzing...
                          </span>
                        </div>
                      </div>
                    )}
                    {step.visual === "customizer" && (
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          {["#2dd4bf", "#14b8a6", "#0d9488", "#0f766e"].map(
                            (color) => (
                              <div
                                key={color}
                                className="w-8 h-8 rounded-lg border-2 border-white shadow-sm"
                                style={{ backgroundColor: color }}
                              />
                            )
                          )}
                        </div>
                        <div className="p-3 bg-white rounded-lg border border-slate-200">
                          <div className="text-xs text-slate-400 mb-1">
                            System Prompt
                          </div>
                          <div className="text-sm text-slate-600">
                            You are a friendly assistant for...
                          </div>
                        </div>
                      </div>
                    )}
                    {step.visual === "preview" && (
                      <div className="relative">
                        <div className="aspect-video rounded-lg bg-white border border-slate-200 overflow-hidden">
                          <div className="h-full flex items-center justify-center">
                            <div className="text-center">
                              <div className="w-10 h-10 rounded-xl bg-mint-500 mx-auto mb-2 flex items-center justify-center">
                                <span className="text-white text-lg">💬</span>
                              </div>
                              <div className="text-xs text-slate-500">
                                Widget Active
                              </div>
                            </div>
                          </div>
                        </div>
                        <motion.div
                          className="absolute -bottom-2 -right-2 px-3 py-1.5 bg-green-500 text-white text-xs font-medium rounded-full shadow-lg"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          Live
                        </motion.div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow between steps (desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10">
                    <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-mint-500" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a href="#waitlist" className="btn-primary text-base px-8 py-4">
            <span>Start Creating</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <p className="text-sm text-slate-500 mt-4">
            Free during beta. No credit card required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks;
