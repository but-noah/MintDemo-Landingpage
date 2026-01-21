import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  Zap,
  Palette,
  Globe,
  Link2,
  CreditCard,
  Bot,
  Shield,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "60-Second Setup",
    description:
      "Paste a URL, watch our AI analyze the entire website, and get a fully trained agent ready to deploy.",
    size: "large",
    gradient: "from-amber-400 to-orange-500",
    stats: { value: "60", label: "seconds" },
  },
  {
    icon: Palette,
    title: "White-Label Everything",
    description:
      "Your brand. Your pricing. Your client portal. Remove all traces of MintDemo if you want.",
    size: "medium",
    gradient: "from-purple-400 to-indigo-500",
  },
  {
    icon: Globe,
    title: "Preview on Real Sites",
    description:
      "See your agent live on the client's actual website before they do. The ultimate sales tool.",
    size: "medium",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    icon: Link2,
    title: "Shareable Demo Links",
    description:
      "Generate instant demo URLs. Share with clients, let them experience the AI firsthand.",
    size: "small",
    gradient: "from-mint-400 to-mint-600",
  },
  {
    icon: CreditCard,
    title: "Stripe-Powered Billing",
    description:
      "Set your own prices. We handle payments, subscriptions, and invoices automatically.",
    size: "small",
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    icon: Bot,
    title: "Best-in-Class AI",
    description:
      "Choose between GPT-4o Mini for cost efficiency or Claude Sonnet for complex conversations.",
    size: "small",
    gradient: "from-rose-400 to-pink-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 compliant infrastructure. Your data is encrypted at rest and in transit.",
    size: "small",
    gradient: "from-slate-400 to-slate-600",
  },
];

export function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="features"
      ref={containerRef}
      className="relative py-24 md:py-32 overflow-hidden bg-slate-50"
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-100 text-mint-700 text-sm font-medium mb-6">
            <span>Everything you need</span>
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-slate-900 mb-4">
            Features That <span className="text-gradient">Convert</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Built for agencies who want to add AI to their service offering
            without the technical overhead.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {/* Large Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bento-card md:col-span-2 lg:row-span-2 p-8 flex flex-col"
          >
            {(() => {
              const Icon = features[0].icon;
              return (
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${features[0].gradient} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
              );
            })()}
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              {features[0].title}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
              {features[0].description}
            </p>

            {/* Animated Timer Visual */}
            <div className="relative bg-slate-50 rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-slate-500">Agent Creation Time</span>
                <span className="text-sm font-medium text-mint-600">
                  Industry Average: 2-4 weeks
                </span>
              </div>
              <div className="flex items-end gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
                  className="text-6xl font-bold text-gradient"
                >
                  60
                </motion.div>
                <div className="pb-2">
                  <div className="text-2xl font-medium text-slate-700">
                    seconds
                  </div>
                  <div className="text-sm text-slate-500">with MintDemo</div>
                </div>
              </div>
              {/* Progress visualization */}
              <div className="mt-6 h-3 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-mint-500 to-mint-400 rounded-full"
                  initial={{ width: "0%" }}
                  animate={isInView ? { width: "100%" } : {}}
                  transition={{ duration: 2, delay: 0.8 }}
                />
              </div>
            </div>
          </motion.div>

          {/* Medium Cards */}
          {features.slice(1, 3).map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bento-card lg:col-span-2 p-6"
            >
              {(() => {
                const Icon = feature.icon;
                return (
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                );
              })()}
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}

          {/* Small Cards */}
          {features.slice(3).map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bento-card p-6"
            >
              {(() => {
                const Icon = feature.icon;
                return (
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                );
              })()}
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* AI Models Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-6 bento-card p-8"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Powered by the Best AI Models
              </h3>
              <p className="text-slate-600">
                Choose the right model for each use case. Fast and cheap, or
                smart and nuanced.
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                  GPT
                </div>
                <div>
                  <div className="font-medium text-slate-900">GPT-4o Mini</div>
                  <div className="text-xs text-slate-500">Fast & Affordable</div>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold text-sm">
                  C
                </div>
                <div>
                  <div className="font-medium text-slate-900">Claude Sonnet</div>
                  <div className="text-xs text-slate-500">Smart & Nuanced</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Features;
