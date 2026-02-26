import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="py-12 bg-slate-900 text-slate-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="relative w-10 h-10">
              <Image
                src="/logo.png"
                alt="Dropship Master Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Dropship<span className="text-emerald-500"> </span>Master
            </span>
          </div>

          <div className="flex gap-8 text-sm font-medium">
            <Link href="#home" className="hover:text-white transition-colors">Home</Link>
            <Link href="#courses" className="hover:text-white transition-colors">Courses</Link>
            <Link href="#faq" className="hover:text-white transition-colors">FAQ</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          </div>

          <p className="text-sm">
            © {new Date().getFullYear()} Dropship Master. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
