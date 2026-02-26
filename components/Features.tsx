'use client';

import { motion } from 'motion/react';
import { Search, Store, Rocket, Users, Globe, BarChart3 } from 'lucide-react';

const features = [
  {
    title: "Product Research",
    description: "Learn the exact frameworks used to find winning products that solve major pain points.",
    icon: Search,
    color: "bg-emerald-500"
  },
  {
    title: "Store Design",
    description: "Build high-converting Shopify stores that build trust and drive sales automatically.",
    icon: Store,
    color: "bg-blue-500"
  },
  {
    title: "Reliable Suppliers",
    description: "Access our vetted list of suppliers to ensure fast shipping and high-quality products.",
    icon: Globe,
    color: "bg-purple-500"
  },
  {
    title: "High-ROAS Ads",
    description: "Master TikTok and Facebook ads with our proven scaling strategies for 6-7 figures.",
    icon: Rocket,
    color: "bg-orange-500"
  },
  {
    title: "Private Community",
    description: "Join our exclusive Discord to network with successful students and get direct feedback.",
    icon: Users,
    color: "bg-pink-500"
  },
  {
    title: "Weekly Updates",
    description: "Our 'Product Vault' is updated weekly with high-potential trending products.",
    icon: BarChart3,
    color: "bg-cyan-500"
  }
];

export function Features() {
  return (
    <section id="courses" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold mb-4">What You&apos;ll Master</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Everything you need to go from zero to your first consistent sales in e-commerce. No fluff, just results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className={`${feature.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
