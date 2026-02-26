import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { FloatingNav } from '@/components/ui/floating-navbar';
import { Home as HomeIcon, BookOpen, HelpCircle, MessageSquare } from 'lucide-react';

export default function Home() {
  const navItems = [
    { name: "Home", link: "#home", icon: <HomeIcon className="h-4 w-4" /> },
    { name: "Courses", link: "#courses", icon: <BookOpen className="h-4 w-4" /> },
    { name: "FAQ", link: "#faq", icon: <HelpCircle className="h-4 w-4" /> },
    { name: "Contact", link: "#contact", icon: <MessageSquare className="h-4 w-4" /> },
  ];

  return (
    <main className="min-h-screen">
      <FloatingNav navItems={navItems} />
      <Hero />
      <Features />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
