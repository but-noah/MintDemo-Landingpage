import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  Building2,
  Network,
  Headphones,
  Globe,
  Award,
  ArrowUpRight,
} from "lucide-react";

const credentials = [
  {
    icon: Building2,
    label: "IT Director",
    value: "German CX Center",
    description: "Leading technology at a major Customer Experience hub",
  },
  {
    icon: Network,
    label: "Industry Network",
    value: "500+ Connections",
    description: "Deep relationships across Telecom & Contact Center space",
  },
  {
    icon: Headphones,
    label: "Enterprise Deployments",
    value: "Voice & Chat AI",
    description: "Hands-on experience deploying agents for Fortune 500",
  },
  {
    icon: Globe,
    label: "Market Focus",
    value: "DACH Region",
    description: "Understanding of European enterprise requirements",
  },
];

export function UnfairAdvantage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="unfair-advantage"
      ref={containerRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-mint-50/30" />

      {/* Large decorative text - editorial style */}
      <div className="absolute top-20 -left-20 text-[20vw] font-black text-slate-100 leading-none select-none pointer-events-none">
        WHY
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section intro with editorial layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-24">
          {/* Left column - large heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              <span>Our Unfair Advantage</span>
            </div>

            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-black text-slate-900 leading-[0.95] tracking-tight mb-6">
              Built by Someone
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-600 via-mint-500 to-mint-400">
                Who's Done This
              </span>
              <br />
              at Enterprise Scale
            </h2>
          </motion.div>

          {/* Right column - supporting text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 lg:pt-32"
          >
            <p className="text-xl text-slate-600 leading-relaxed mb-6">
              This isn't another AI tool built by developers who've never talked
              to a customer. MintDemo comes from{" "}
              <span className="text-slate-900 font-semibold">
                years in the trenches
              </span>{" "}
              of enterprise customer experience.
            </p>
            <p className="text-slate-500 leading-relaxed">
              When you've deployed voice and chat agents for companies with
              millions of customers, you learn what actually works—and what's
              just hype.
            </p>
          </motion.div>
        </div>

        {/* Credentials Grid - Asymmetric bento layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {credentials.map((cred, index) => (
            <motion.div
              key={cred.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className={`group relative ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="bento-card p-6 h-full hover:border-mint-300 transition-all duration-300">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-mint-100 to-mint-50 border border-mint-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <cred.icon className="w-6 h-6 text-mint-600" />
                </div>

                {/* Label */}
                <div className="text-sm font-medium text-slate-500 mb-1">
                  {cred.label}
                </div>

                {/* Value */}
                <div className="text-xl font-bold text-slate-900 mb-2">
                  {cred.value}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed">
                  {cred.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 text-center"
        >
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 text-mint-600 font-medium hover:text-mint-700 transition-colors group"
          >
            <span>Join the waitlist and work with someone who gets it</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default UnfairAdvantage;
