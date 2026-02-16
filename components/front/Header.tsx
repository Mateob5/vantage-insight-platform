"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { IconChartInfographic } from "@tabler/icons-react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { Button } from "../ui/button";

const navigation = [
  { name: "Inicio", href: "/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/jeronimo-andres-m-bazan-r-53a81b238/" },
  { name: "GitHub", href: "https://github.com/Mateob5" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/70 backdrop-blur-xl shadow-sm border-b border-zinc-200/50 py-2" 
          : "bg-transparent py-4"
      }`}
    >
      <nav className="flex items-center justify-between px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Branding: Vantage Insight */}
        <div className="flex lg:flex-1">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-primary p-2 rounded-xl shadow-[0_0_15px_rgba(var(--primary),0.3)] group-hover:scale-110 transition-transform">
              <IconChartInfographic className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-black text-xl tracking-tighter text-zinc-900 dark:text-white">
              Vantage <span className="text-primary italic">Insight</span>
            </span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-full p-2.5 text-zinc-700 hover:bg-zinc-100 transition-colors"
          >
            <Bars3Icon className="size-6" />
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-10">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : "_self"}
              className="text-xs font-bold uppercase tracking-widest text-zinc-600 hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Auth Actions */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center gap-x-6">
          {session ? (
            <Button asChild className="rounded-full px-6 shadow-lg shadow-primary/20 hover:scale-105 transition-all">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <>
              <Link href="/login" className="text-sm font-bold text-zinc-900 hover:text-primary transition-colors">
                Iniciar Sesión
              </Link>
              <Button asChild variant="outline" className="rounded-full border-primary/20 hover:bg-primary/5">
                <Link href="/signup">Crear Cuenta</Link>
              </Button>
            </>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50 bg-zinc-950/20 backdrop-blur-md" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center space-x-3">
              <IconChartInfographic className="h-6 w-6 text-primary" />
              <span className="font-black text-xl tracking-tighter">Vantage Insight</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100"
            >
              <XMarkIcon className="size-6" />
            </button>
          </div>
          <div className="space-y-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-2"
              >
                {item.name}
              </a>
            ))}
            <div className="pt-6 space-y-4">
              <Button className="w-full rounded-xl py-6 text-lg" asChild>
                <Link href="/login">Acceder</Link>
              </Button>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}