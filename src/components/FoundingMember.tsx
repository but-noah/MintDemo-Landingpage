import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Crown, Lock, Users, Sparkles } from "lucide-react";

export function FoundingMember() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="founding-member"
      ref={containerRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Dark premium background */}
      <div className="absolute inset-0 bg-slate-950" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 212, 191, 0.5) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(45, 212, 191, 0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow effects */}
      <div className="glow-orb w-[600px] h-[600px] bg-mint-500/10 -left-60 top-1/2 -translate-y-1/2" />
      <div className="glow-orb w-[400px] h-[400px] bg-mint-400/10 -right-40 top-20" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-mint-500/10 border border-mint-500/20 text-mint-400 text-sm font-medium mb-6">
              <Crown className="w-4 h-4" />
              <span>Limited Availability</span>
            </div>

            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold mb-6 leading-[1.1]">
              <span className="text-white">Become a</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-400 to-mint-300">
                Founding Member
              </span>
            </h2>

            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Early supporters get exclusive pricing locked in forever.
              No price increases. No bait-and-switch. Just a genuine thank you
              for believing in us from day one.
            </p>

            <div className="space-y-4 mb-10">
              {[
                { icon: Lock, text: "Lock in your rate permanently" },
                { icon: Users, text: "Only 100 founding spots available" },
                { icon: Sparkles, text: "Lifetime access to all future features" },
              ].map((item, idx) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-mint-500/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-mint-400" />
                  </div>
                  <span className="text-slate-300">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#waitlist"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-mint-500 to-mint-400 text-white font-semibold text-base hover:shadow-[0_0_40px_rgba(45,212,191,0.4)] transition-all duration-300 hover:scale-105"
            >
              <span>Claim Your Spot</span>
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </motion.div>

          {/* Right: Founding Member Card Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotateY: -10 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative perspective-1000"
          >
            {/* Card glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-mint-500/20 to-mint-400/10 rounded-3xl blur-3xl" />

            {/* The Card */}
            <div className="relative">
              {/* Card outer shell */}
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-[1px] overflow-hidden">
                {/* Animated border gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-mint-500/50 via-transparent to-mint-400/50 animate-[spin_8s_linear_infinite] origin-center" />

                {/* Card inner */}
                <div className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 rounded-3xl p-8 md:p-10">
                  {/* Card header */}
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-5 h-5 text-mint-400" />
                        <span className="text-mint-400 font-medium text-sm tracking-wide uppercase">
                          Founding Member
                        </span>
                      </div>
                      <div className="text-3xl font-bold text-white">
                        MintDemo
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mint-400 to-mint-500 flex items-center justify-center">
                      <Crown className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Decorative chip */}
                  <div className="mb-8">
                    <div className="w-14 h-10 rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 opacity-80" />
                  </div>

                  {/* Card number style display */}
                  <div className="mb-8">
                    <div className="font-mono text-2xl text-slate-400 tracking-[0.2em]">
                      •••• •••• •••• <span className="text-white">0001</span>
                    </div>
                  </div>

                  {/* Card footer */}
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                        Member Since
                      </div>
                      <div className="text-white font-medium">
                        {new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                        Status
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-mint-400 animate-pulse" />
                        <span className="text-mint-400 font-medium">Lifetime</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full text-slate-900 font-bold text-sm shadow-lg"
              >
                50% OFF Forever
              </motion.div>
            </div>

            {/* Spots remaining indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6 text-center"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-mint-400 to-mint-600 border-2 border-slate-900 flex items-center justify-center text-[10px] text-white font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-slate-400">
                  <span className="text-white font-semibold">73</span> spots remaining
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FoundingMember;
