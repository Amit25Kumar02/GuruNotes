"use client";
import { Mail, Phone, MapPin, Download, CreditCard } from "lucide-react";
import Image from "next/image";

export default function AppFooter() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const isMobile = window.innerWidth < 1024;
    const headerOffset = 80 - (isMobile ? 20 : 20);
    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };
  return (
    <footer className="w-full bg-gradient-to-br from-[#101828] via-[#5B00A6] to-[#101828] text-[#FFFFFF] pt-24 pb-10">

      {/* CTA SECTION */}
      <div className="text-center max-w-3xl mx-auto px-4 mb-20">
        <h2 className="text-3xl md:text-[40px] font-bold mb-4 text-[#FFFFFF]">
          Ready to Boost Your Exam Preparation?
        </h2>
        <p className="text-[#E9D4FF] mb-8">
          Download Guru Notes and start learning in minutes.<br />
          Join 5L+ students who trust us.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="bg-[#F97316] hover:bg-[#EA580C] text-[#FFFFFF] transition px-6 py-3 rounded-full font-semibold shadow-lg flex items-center gap-2"
          >
            <Download size={18} strokeWidth={2.4} />
            Download on Google Play
          </a>

          <a
            href="#"
            className="bg-[#FFFFFF] text-[#5B00A6] hover:bg-[#E9D4FF] transition px-6 py-3 rounded-full font-semibold shadow flex items-center gap-2"
          >
            <CreditCard size={18} strokeWidth={2.4} />
            Contact Support
          </a>
        </div>
      </div>

      {/* FOOTER GRID */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-[#FFFFFF1A] pt-12">

        {/* Logo + About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                history.pushState(null, "", "/");
                // setOpen(false);
              }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Image
                src="/assets/navbar/logo.png"
                alt="Guru Notes Logo"
                width={40}
                height={40}
              />
              <span className="text-xl font-bold text-[#FFFFFF] cursor-pointer">Guru Notes</span>
            </button>
          </div>

          <p className="text-[#FFFFFF] text-sm mb-4">
            Smart notes for serious students.
          </p>
          <p className="text-[#FFFFFF] text-sm">
            A Dhurina Ventures Private Limited product
          </p>
        </div>

        {/* Product Column */}
        <div>
          <h3 className="font-semibold mb-4 text-[#FFFFFF]">Product</h3>
          <ul className="space-y-2 text-[#FFFFFF] ">
            <li><button onClick={() => scrollToSection("features")} className="hover:text-[#FFFFFF]/80 text-left cursor-pointer">Features</button></li>
            <li><button onClick={() => scrollToSection("howItWorks")} className="hover:text-[#FFFFFF]/80 text-left cursor-pointer">How It Works</button></li>
            <li><button onClick={() => scrollToSection("pricing")} className="hover:text-[#FFFFFF]/80 text-left cursor-pointer">Pricing</button></li>
            <li><button onClick={() => scrollToSection("hero")} className="hover:text-[#FFFFFF]/80 text-left cursor-pointer">Download</button></li>
          </ul>
        </div>

        {/* Resources Column */}
        <div>
          <h3 className="font-semibold mb-4 text-[#FFFFFF">Resources</h3>
          <ul className="space-y-2 text-[#FFFFFF] ">
            <li><button onClick={() => scrollToSection("exams")} className="hover:text-[#FFFFFF]/80 text-left cursor-pointer">Subjects & Exams</button></li>
            <li><button onClick={() => scrollToSection("faqs")} className="hover:text-[#FFFFFF]/80 text-left cursor-pointer">FAQs</button></li>
            <li><button onClick={() => scrollToSection("contact")} className="hover:text-[#FFFFFF]/80 text-left cursor-pointer">Support</button></li>
            <li><a href="#" className="hover:text-[#FFFFFF]/80 cursor-pointer">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="font-semibold mb-4 text-[#FFFFFF]">Contact</h3>

          <div className="space-y-3 text-[#FFFFFF]">
            <p className="flex items-center gap-2">
              <Mail size={18} className="text-[#F97316] cursor-pointer" /> support@gurunotes.com
            </p>

            <p className="flex items-center gap-2">
              <Phone size={18} className="text-[#F97316] cursor-pointer" /> +91-XXXX-XXXXXX
            </p>

            <p className="flex items-center gap-2">
              <MapPin size={18} className="text-[#F97316] cursor-pointer" /> India
            </p>
          </div>
        </div>
      </div>

      {/* COPYRIGHT ROW */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-[#FFFFFF1A] flex flex-col md:flex-row justify-between text-[#FFFFFF] text-sm">
        <p>© 2024 Guru Notes / Dhurina Ventures Private Limited. All rights reserved.</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#FFFFFF]">Privacy Policy</a>
          <a href="#" className="hover:text-[#FFFFFF]">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
