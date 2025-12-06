import React, { useEffect, useRef, useState } from "react";
import TopNavigation from "./components/TopNavigation";
import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import Gallery from "./components/Gallery";
import Products from "./components/Products";
import Overview from "./components/Overview";
import ContactUs from "./components/ContactUs";

export type Section =
  | "home"
  | "about"
  | "gallery"
  | "products"
  | "contact"
  | "overview"; // unified lowercase

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [selectedTitle, setSelectedTitle] = useState<string>("Temple Gopuram");

  // Refs for DOM scrolling (optional)
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const scrollToSection = (section: Section) => {
    setActiveSection(section);

    const id = section; // ids now match section keys (home, about, gallery, products, contact, overview)
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-slate-900 text-white font-sans"
    >
      <TopNavigation scrollToSection={scrollToSection} />

      {/* Single page: all sections are mounted and stacked vertically */}
      <main className="pt-20">
        <section id="home">
          <Home isActive={true} setActiveSection={(s) => scrollToSection(s)} />
        </section>

        <section id="about">
          {/* AboutUs used to rely on isActive; to create a true single-page layout we keep it mounted */}
          <AboutUs isActive={true} />
        </section>

        <section id="gallery">
          <Gallery
            isActive={true}
            setActiveSection={(s) => scrollToSection(s)}
            setSelectedTitle={(t: string) => setSelectedTitle(t)}
          />
        </section>

        <section id="products">
          <Products isActive={true} />
        </section>

        <section id="overview">
          <Overview isActive={true} title={selectedTitle} />
        </section>

        <section id="contact">
          <ContactUs isActive={true} />
        </section>
      </main>

      {/* small floating quick actions */}
      <div className="fixed right-6 bottom-6 z-50 flex flex-col gap-3">
        <button
          className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full shadow-lg"
          onClick={() => scrollToSection("home")}
          title="Back to top"
        >
          ↑
        </button>
      </div>
    </div>
  );
}
