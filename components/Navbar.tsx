'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ShoppingCart, Menu, X } from 'lucide-react';

import Image from 'next/image';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-10 h-10 group-hover:scale-110 transition-transform">
                <Image
                  src="/logo.png"
                  alt="Dropship Master Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-display text-xl font-bold tracking-tight">
                Dropship<span className="text-emerald-500"> </span>Master
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#home" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Home</Link>
            <Link href="#courses" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Courses</Link>
            <Link href="#faq" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">FAQ</Link>
            <Link href="#contact" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Contact</Link>
            <Link
              href="https://whop.com/dropship-master/dropship-master-pro/"
              target="_blank"
              className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/10"
            >
              Join Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-100 px-4 py-6 flex flex-col gap-4"
        >
          <Link href="#home" onClick={() => setIsOpen(false)} className="text-lg font-medium">Home</Link>
          <Link href="#courses" onClick={() => setIsOpen(false)} className="text-lg font-medium">Courses</Link>
          <Link href="#faq" onClick={() => setIsOpen(false)} className="text-lg font-medium">FAQ</Link>
          <Link href="#contact" onClick={() => setIsOpen(false)} className="text-lg font-medium">Contact</Link>
          <Link
            href="https://whop.com/dropship-master/dropship-master-pro/"
            target="_blank"
            className="bg-emerald-600 text-white px-5 py-3 rounded-xl text-center font-semibold"
          >
            Join Now
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
