"use client";

import Image from "next/image";
import Logo from "@/public/assets/navbar/logo.png";
import { useState, useRef } from "react";
import { Menu, X, Download } from "lucide-react";
import { MutableRefObject } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const headerRef: MutableRefObject<HTMLElement | null> = useRef(null);

  const navItems = [
    { label: "Features", href: "features" },
    { label: "How It Works", href: "howItWorks" },
    { label: "Subjects & Exams", href: "exams" },
    { label: "Pricing", href: "pricing" },
    { label: "FAQs", href: "faqs" },
    { label: "Contact", href: "contact" },
  ];

  const getHeaderHeight = () => {
    if (!headerRef.current) return 80;
    const isMobile = window.innerWidth < 1024;
    return headerRef.current.clientHeight - (isMobile ? 400 : 1);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const headerOffset = getHeaderHeight();

    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    history.pushState(null, "", `#${id}`);

    setOpen(false); 
  };

  return (
    <nav
      ref={headerRef}
      className="w-full bg-white fixed top-0 left-0 z-50 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4 flex items-center justify-between">
        
      
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            history.pushState(null, "", "/");
            setOpen(false);
          }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <Image src={Logo} width={39} height={39} alt="Guru Notes Logo" />
          <span className="text-xl font-bold text-[#5B00A6]">Guru Notes</span>
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-8 lg:gap-4 xl:gap-8 text-[#364153] font-semibold text-[16px]">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="hover:text-[#5B00A6] transition cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* DESKTOP DOWNLOAD BUTTON */}
        <div className="hidden lg:block">
          <button
            onClick={() => scrollToSection("download")}
            className="bg-[#F97316] text-white px-5 py-2 rounded-full flex items-center gap-2 cursor-pointer"
          >
            <Download size={18} strokeWidth={2.4} />
            Download App
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden bg-white px-4 pb-4 space-y-4 shadow-inner">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="block text-[#364153] w-full text-left py-2"
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => scrollToSection("download")}
            className="bg-[#F97316] hover:bg-[#EA580C] text-white px-4 py-3 rounded-full w-full flex items-center justify-center gap-2"
          >
            <Download size={18} strokeWidth={2.4} />
            Download App
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
