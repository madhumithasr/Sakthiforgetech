import { useState } from "react";
import { Mail, Facebook, Instagram, PhoneCall, Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  GiTempleGate,
  GiChisel,
  GiStoneBust,
  GiStoneStack,
} from "react-icons/gi";
import { IconType } from "react-icons";
import { Section } from "../App";

interface TopNavigationProps {
  scrollToSection: (section: Section) => void;
}

interface NavItem {
  id: Section;
  icon: IconType;
  label: string;
}

export default function TopNavigation({ scrollToSection }: TopNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: "home", icon: GiTempleGate, label: "Home" },
    { id: "about", icon: GiStoneBust, label: "About Us" },
    { id: "gallery", icon: GiStoneStack, label: "Gallery" },
    { id: "products", icon: GiChisel, label: "Our Works" },
    { id: "contact", icon: PhoneCall, label: "Contact Us" },
  ];

  const handleNavClick = (id: Section) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="fixed top-4 right-4 z-50 md:hidden bg-slate-900 text-white p-3 rounded-lg shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Header WHITE */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-lg border-b border-gray-200 backdrop-blur-md z-40">
        <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="/sri_logo-removebg.png"
              alt="Logo"
              className="w-14 h-14 object-contain"
            />
            <h1 className="text-slate-900 font-bold text-xl tracking-wide hidden md:block">
              Sri Sakthi Forgetech
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-800 hover:text-blue-600 transition-all duration-300 rounded-md"
              >
                <item.icon size={22} className="text-slate-800" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Social Section */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              className="text-slate-700 hover:text-blue-600"
            >
              <Facebook size={20} />
            </a>

            <a
              href="https://instagram.com/srisakthi_forgetech"
              target="_blank"
              className="text-slate-700 hover:text-pink-600"
            >
              <Instagram size={20} />
            </a>

            <button
              onClick={() =>
                window.open("https://wa.me/918610746655", "_blank")
              }
              className="p-2 bg-green-600 rounded-full hover:scale-110 transition"
            >
              <FaWhatsapp size={20} className="text-white" />
            </button>

            <button
              onClick={() =>
                (window.location.href = "mailto:Srisakthiforgetech@gmail.com")
              }
              className="p-2 bg-blue-600 rounded-full hover:scale-110 transition"
            >
              <Mail size={20} className="text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Drawer (WHITE) */}
      <div
        className={`fixed top-20 left-0 w-full bg-white shadow-xl z-50 md:hidden transition-all duration-300 ${
          isOpen ? "max-h-96 py-6" : "max-h-0 overflow-hidden"
        }`}
      >
        <nav className="flex flex-col items-start px-6 space-y-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="flex items-center gap-3 text-lg w-full text-left py-2 text-slate-800 hover:text-blue-600"
            >
              <item.icon size={24} className="text-slate-800" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
