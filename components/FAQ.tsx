'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What is Dropship Master?",
        a: "Dropship Master is an all-in-one education platform designed to take you from zero to your first consistent sales in e-commerce. We provide the blueprint for product research, store design, and high-converting ad strategies."
      },
      {
        q: "Is this course for beginners?",
        a: "Absolutely. We designed this specifically for people who have never built a store before. We cover everything from setting up your domain to launching your first TikTok or Facebook ad."
      },
      {
        q: "How much capital do I need to start dropshipping?",
        a: "While you can start with very little, we recommend having at least $200–$500 for initial costs like your Shopify subscription, domain name, and testing your first few rounds of advertisements."
      }
    ]
  },
  {
    category: "Course Content & Access",
    questions: [
      {
        q: "How long do I have access to the course?",
        a: "Once you purchase your membership on Whop, you have lifetime access to the curriculum, including all future updates as the e-commerce landscape evolves."
      },
      {
        q: "Do you provide a list of winning products?",
        a: "Yes! Our 'Product Vault' is updated weekly with vetted, high-potential products that are currently trending or solve a major pain point for consumers."
      },
      {
        q: "Is there a community or Discord I can join?",
        a: "Yes! When you join Dropship Master on Whop, you gain instant access to our private community where you can network with other students and get direct feedback on your store."
      }
    ]
  },
  {
    category: "Success & Expectations",
    questions: [
      {
        q: "How soon will I see results?",
        a: "Success depends on your work ethic and testing. Some students see their first sale within 48 hours of launching ads, while others take a few weeks to find their winning product. Consistency is the key."
      },
      {
        q: "Do I need to live in the USA to do this?",
        a: "No. Dropshipping is a global business. You can run your store from anywhere in the world as long as you have a laptop and an internet connection."
      }
    ]
  }
];

function FAQItem({ q, a }: { q: string, a: string }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">{q}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 leading-relaxed">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Got questions? We&apos;ve got answers.</p>
        </div>

        <div className="space-y-12">
          {faqs.map((category, idx) => (
            <div key={idx}>
              <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-600 mb-6">{category.category}</h3>
              <div className="bg-white rounded-3xl border border-slate-100 px-8 shadow-sm">
                {category.questions.map((item, qIdx) => (
                  <FAQItem key={qIdx} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
