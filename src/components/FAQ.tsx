import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "../lib/utils";

const faqs = [
  {
    question: "How long does it take to create an AI agent?",
    answer:
      "Most agents are ready in under 60 seconds. Just paste a URL, and our AI analyzes the website content, extracts relevant information, and creates a fully trained chatbot. Complex sites with hundreds of pages may take up to 90 seconds.",
  },
  {
    question: "What websites work with MintDemo?",
    answer:
      "MintDemo works with any publicly accessible website. We support WordPress, Webflow, Squarespace, Shopify, custom-built sites, and more. Sites behind login walls or with heavy JavaScript rendering may require our manual upload option.",
  },
  {
    question: "Do I need coding or AI knowledge?",
    answer:
      "Absolutely not. MintDemo is designed for agencies without technical AI expertise. If you can copy and paste a URL, you can create an AI agent. We handle all the complex AI infrastructure behind the scenes.",
  },
  {
    question: "How does billing work for my clients?",
    answer:
      "You set your own prices for setup fees and monthly maintenance. We generate Stripe payment links for you to share with clients. When they pay, their agent activates automatically. We only take a 1.5% transaction fee.",
  },
  {
    question: "Can I fully white-label the experience?",
    answer:
      "Yes! Grow and Scale plans include complete white-labeling. Your clients will see your logo, your colors, and your domain. There's no mention of MintDemo anywhere in the client-facing experience.",
  },
  {
    question: "What AI models are available?",
    answer:
      "We offer GPT-4o Mini for cost-effective, fast responses, and Claude Sonnet 4 for more nuanced, complex conversations. You can choose the right model for each agent based on your client's needs and budget.",
  },
  {
    question: "Is my data and my clients' data secure?",
    answer:
      "Security is our top priority. All data is encrypted at rest and in transit. We're SOC 2 Type II compliant and GDPR-ready. Chat data is retained for 90 days by default, and clients can request deletion at any time.",
  },
  {
    question: "What support is included?",
    answer:
      "All plans include email support with 24-hour response times. Grow plans get priority support, and Scale plans include a dedicated account manager plus custom onboarding for your team.",
  },
];

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-slate-100 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-medium text-slate-900 pr-4 group-hover:text-mint-600 transition-colors">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors",
            isOpen ? "bg-mint-100 text-mint-600" : "bg-slate-100 text-slate-400"
          )}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 leading-relaxed pr-12">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" ref={containerRef} className="relative py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-100 text-mint-700 text-sm font-medium mb-6">
            <MessageCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-slate-900 mb-4">
            Frequently Asked{" "}
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about MintDemo. Can't find the answer?{" "}
            <a
              href="mailto:hello@mintdemo.ai"
              className="text-mint-600 font-medium hover:underline"
            >
              Reach out to us
            </a>
            .
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bento-card p-2 md:p-4"
        >
          <div className="divide-y divide-slate-100">
            {faqs.map((faq, index) => (
              <div key={index} className="px-4 md:px-6">
                <FAQItem
                  faq={faq}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-600 mb-4">Still have questions?</p>
          <a
            href="mailto:hello@mintdemo.ai"
            className="btn-secondary text-sm px-6 py-3"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Contact Us</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default FAQ;
