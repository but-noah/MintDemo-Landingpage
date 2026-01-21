import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Check, ArrowRight, Sparkles, TrendingUp } from "lucide-react";

const plans = [
  {
    name: "Launch",
    price: 79,
    yearlyPrice: 790,
    description: "Perfect for getting started",
    features: [
      "5 AI Agents",
      "5,000 GPT-4o Mini messages",
      "1,000 Claude Sonnet messages",
      "White-label client portal",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Grow",
    price: 199,
    yearlyPrice: 1990,
    description: "For scaling agencies",
    features: [
      "20 AI Agents",
      "25,000 GPT-4o Mini messages",
      "5,000 Claude Sonnet messages",
      "White-label everything",
      "Priority support",
      "Custom branding",
    ],
    popular: true,
  },
  {
    name: "Scale",
    price: 499,
    yearlyPrice: 4990,
    description: "For high-volume agencies",
    features: [
      "Unlimited Agents",
      "100,000 GPT-4o Mini messages",
      "20,000 Claude Sonnet messages",
      "Dedicated account manager",
      "Custom integrations",
      "SLA guarantee",
    ],
    popular: false,
  },
];

export function Pricing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section
      id="pricing"
      ref={containerRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="glow-orb w-[600px] h-[600px] bg-mint-200/30 -left-40 top-0 animate-pulse-glow" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-100 text-mint-700 text-sm font-medium mb-6">
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-slate-900 mb-4">
            Simple, <span className="text-gradient">Predictable</span> Pricing
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            You set your own prices for clients. We just take a small 1.5%
            transaction fee.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span
              className={`text-sm font-medium transition-colors ${
                !isYearly ? "text-slate-900" : "text-slate-500"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                isYearly ? "bg-mint-500" : "bg-slate-300"
              }`}
            >
              <motion.div
                className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md"
                animate={{ x: isYearly ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${
                isYearly ? "text-slate-900" : "text-slate-500"
              }`}
            >
              Yearly
            </span>
            <span className="px-2 py-1 bg-mint-100 text-mint-700 text-xs font-medium rounded-full">
              Save 2 months
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative ${plan.popular ? "pt-4" : ""}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-mint-500 to-mint-400 text-white text-sm font-medium rounded-full flex items-center gap-1.5 z-10 shadow-lg">
                  <Sparkles className="w-4 h-4" />
                  Most Popular
                </div>
              )}

              <div className={`bento-card p-8 h-full ${
                plan.popular
                  ? "ring-2 ring-mint-500 shadow-xl shadow-mint-500/10"
                  : ""
              }`}>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-slate-500">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">
                    ${isYearly ? Math.round(plan.yearlyPrice / 12) : plan.price}
                  </span>
                  <span className="text-slate-500">/month</span>
                </div>
                {isYearly && (
                  <p className="text-sm text-mint-600 mt-1">
                    Billed ${plan.yearlyPrice}/year
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-mint-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-mint-600" />
                    </div>
                    <span className="text-slate-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-medium transition-all ${
                  plan.popular
                    ? "btn-primary"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>Join Waitlist</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Revenue Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bento-card p-8 md:p-10"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="lg:w-1/2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  How Agencies Make Money
                </h3>
              </div>
              <p className="text-slate-600 mb-6">
                The math is simple. You pay us a flat monthly fee, then charge
                your clients whatever you want. Most agencies see 10-20x ROI.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">You pay MintDemo</span>
                  <span className="font-semibold text-slate-900">
                    $79-499/month
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">You charge clients</span>
                  <span className="font-semibold text-slate-900">
                    $500-2,000 setup + $200-500/month
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">We take</span>
                  <span className="font-semibold text-slate-900">
                    1.5% transaction fee
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className="bg-gradient-to-br from-mint-50 to-mint-100/50 rounded-2xl p-8 text-center">
                <p className="text-sm font-medium text-mint-700 mb-2">
                  Average Agency Profit
                </p>
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6, type: "spring" }}
                  className="text-5xl md:text-6xl font-bold text-gradient mb-2"
                >
                  $3K-15K
                </motion.div>
                <p className="text-slate-600">per month with just 10 clients</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Pricing;
