import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Play, Send, Sparkles } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [typedText, setTypedText] = useState("");
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [waitlistCount, setWaitlistCount] = useState(847);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0]);

  const messages = [
    { role: "ai", text: "Hi! I'm your AI assistant. How can I help you today?" },
    { role: "user", text: "What are your business hours?" },
    { role: "ai", text: "We're open Monday-Friday, 9 AM to 6 PM EST. Would you like to schedule a call?" },
  ];

  // Simulated typing effect for widget
  useEffect(() => {
    const message = messages[currentMessageIndex];
    if (!message) return;

    let charIndex = 0;
    const interval = setInterval(() => {
      if (charIndex < message.text.length) {
        setTypedText(message.text.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          if (currentMessageIndex < messages.length - 1) {
            setCurrentMessageIndex((prev) => prev + 1);
            setTypedText("");
          }
        }, 1500);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [currentMessageIndex]);

  // Simulate waitlist count incrementing
  useEffect(() => {
    const interval = setInterval(() => {
      setWaitlistCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 overflow-hidden gradient-mesh"
    >
      {/* Ambient Glow Orbs */}
      <div className="glow-orb w-[500px] h-[500px] bg-mint-300/40 top-20 -left-32 animate-float" />
      <div
        className="glow-orb w-[400px] h-[400px] bg-mint-200/30 bottom-32 -right-20 animate-float"
        style={{ animationDelay: "-10s" }}
      />
      <div
        className="glow-orb w-[300px] h-[300px] bg-mint-400/20 top-1/2 left-1/2 animate-float"
        style={{ animationDelay: "-5s" }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative max-w-7xl mx-auto px-6 lg:px-8"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-50 border border-mint-200 text-mint-700 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Now in Private Beta</span>
            <div className="w-2 h-2 rounded-full bg-mint-400 animate-pulse" />
          </div>
        </motion.div>

        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <motion.h1
            className="text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[1.05] tracking-tight text-slate-900"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Create AI Agents
            <br />
            <span className="text-gradient">That Actually Sell</span>
          </motion.h1>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          From URL to live demo in <span className="font-semibold text-mint-600">60 seconds</span>.
          No coding. No AI expertise. Just paste a URL and close deals.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <a href="#waitlist" className="btn-primary text-base px-8 py-4">
            <span>Get Early Access</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <button className="btn-secondary text-base px-8 py-4">
            <Play className="w-5 h-5" />
            <span>Watch Demo</span>
          </button>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center justify-center gap-6 mb-16"
        >
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-mint-400 to-mint-600 border-2 border-white flex items-center justify-center text-white text-xs font-semibold"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">{waitlistCount.toLocaleString()}</span>{" "}
            agencies on the waitlist
          </p>
        </motion.div>

        {/* Browser Mockup with Widget */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="browser-mockup relative">
            {/* Browser Header */}
            <div className="browser-mockup-header">
              <div className="browser-mockup-dot bg-red-400" />
              <div className="browser-mockup-dot bg-yellow-400" />
              <div className="browser-mockup-dot bg-green-400" />
              <div className="browser-mockup-url">
                <span className="text-mint-600 font-medium">https://</span>
                your-client-website.com
              </div>
            </div>

            {/* Browser Content - Simulated Website */}
            <div className="relative bg-gradient-to-b from-slate-50 to-white p-8 md:p-12 min-h-[400px] md:min-h-[500px]">
              {/* Fake website content */}
              <div className="space-y-6 opacity-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-slate-200" />
                  <div className="h-6 w-32 rounded bg-slate-200" />
                  <div className="ml-auto flex gap-4">
                    <div className="h-4 w-16 rounded bg-slate-200" />
                    <div className="h-4 w-16 rounded bg-slate-200" />
                    <div className="h-4 w-16 rounded bg-slate-200" />
                  </div>
                </div>
                <div className="pt-12">
                  <div className="h-10 w-3/4 rounded bg-slate-200 mb-4" />
                  <div className="h-6 w-1/2 rounded bg-slate-200 mb-8" />
                  <div className="h-12 w-40 rounded-full bg-slate-200" />
                </div>
                <div className="grid grid-cols-3 gap-6 pt-12">
                  <div className="h-32 rounded-xl bg-slate-200" />
                  <div className="h-32 rounded-xl bg-slate-200" />
                  <div className="h-32 rounded-xl bg-slate-200" />
                </div>
              </div>

              {/* Chat Widget - The Star */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="widget-preview"
              >
                <div className="widget-header flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">AI Assistant</div>
                    <div className="text-xs text-mint-100">Powered by MintDemo</div>
                  </div>
                </div>

                <div className="widget-messages">
                  {messages.slice(0, currentMessageIndex + 1).map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`widget-message ${
                        msg.role === "ai" ? "widget-message-ai" : "widget-message-user"
                      }`}
                    >
                      {idx === currentMessageIndex ? typedText : msg.text}
                      {idx === currentMessageIndex && (
                        <span className="animate-pulse">|</span>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="widget-input">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="bg-slate-50"
                    readOnly
                  />
                  <button>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Floating elements for visual interest */}
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-8 w-16 h-16 rounded-2xl bg-gradient-to-br from-mint-400 to-mint-500 shadow-lg shadow-mint-400/30 flex items-center justify-center text-white text-2xl"
          >
            60s
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
