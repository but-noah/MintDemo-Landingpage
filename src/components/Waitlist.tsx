import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight, Check, Users, Gift, Zap } from "lucide-react";

const benefits = [
  { icon: Zap, text: "Free during beta" },
  { icon: Gift, text: "Lifetime 50% off for first 100" },
  { icon: Users, text: "Exclusive founder community" },
];

export function Waitlist() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [waitlistPosition, setWaitlistPosition] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulate submission
      setWaitlistPosition(847 + Math.floor(Math.random() * 10));
      setIsSubmitted(true);
    }
  };

  return (
    <section
      id="waitlist"
      ref={containerRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-mint-500 via-mint-400 to-mint-500" />

      {/* Mesh pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating orbs */}
      <div className="glow-orb w-[400px] h-[400px] bg-white/20 -left-32 -top-32 animate-float" />
      <div
        className="glow-orb w-[500px] h-[500px] bg-mint-300/30 -right-40 -bottom-40 animate-float"
        style={{ animationDelay: "-8s" }}
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {!isSubmitted ? (
            <>
              {/* Pre-submission state */}
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-white mb-6">
                Ready to Transform
                <br />
                Your Agency?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Join {847} forward-thinking agencies already on the waitlist.
                Be first to access the future of AI sales.
              </p>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-8">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    required
                    className="flex-1 px-6 py-4 rounded-full bg-white/95 text-slate-900 placeholder-slate-400 text-base font-medium focus:outline-none focus:ring-4 focus:ring-white/30 shadow-lg"
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 rounded-full bg-slate-900 text-white font-semibold text-base hover:bg-slate-800 transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Get Early Access</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center justify-center gap-6 text-white/80">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.text}
                    className="flex items-center gap-2 text-sm"
                  >
                    <benefit.icon className="w-4 h-4" />
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Post-submission state */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-white mb-4">
                  You're In!
                </h2>
                <p className="text-xl text-white/90 mb-8">
                  You're <span className="font-bold">#{waitlistPosition}</span>{" "}
                  on the waitlist.
                </p>

                {/* Gamification */}
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 max-w-md mx-auto">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Move up the list
                  </h3>
                  <p className="text-white/80 text-sm mb-6">
                    Share your unique link to skip ahead. Top 100 get lifetime
                    50% off.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={`mintdemo.ai/join/${btoa(email).slice(0, 8)}`}
                      readOnly
                      className="flex-1 px-4 py-3 rounded-xl bg-white/20 text-white text-sm font-medium"
                    />
                    <button
                      className="px-4 py-3 rounded-xl bg-white text-mint-600 font-medium text-sm hover:bg-white/90 transition-colors"
                      onClick={() => navigator.clipboard.writeText(`https://mintdemo.ai/join/${btoa(email).slice(0, 8)}`)}
                    >
                      Copy
                    </button>
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-white/60 text-xs">
                      +3 referrals = Jump 50 spots · +5 referrals = Early access
                    </p>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default Waitlist;
