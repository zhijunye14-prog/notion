import React from "react";
import { ArrowDown, Mail, Phone, Calendar, Globe } from "lucide-react";
import { useFullPageScroll } from "../context/FullPageContext";
import { useLanguage } from "../context/LanguageContext";
import handAxeImg from "../assets/images/hand_axe_illustration_1781954011297.jpg";

export default function Hero() {
  const { language, setLanguage, t } = useLanguage();
  const { goToSection } = useFullPageScroll();

  return (
    <section id="hero" className="slide-section flex flex-col justify-between pt-8 pb-16 px-6 md:px-16 lg:px-24 bg-white select-none">
      {/* Top Deck Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-sans text-3xl font-extrabold tracking-tight text-[#FF6B52]">
            {t.notion}
          </span>
          <span className="font-mono text-[10px] uppercase text-[#B5B5B5] tracking-widest border border-gray-200 px-1.5 py-0.5 rounded">
            {t.preSeedPitch}
          </span>
          
          {/* Flat Minimalist Language Selector with globe icon */}
          <div className="inline-flex items-center gap-1.5 ml-2 bg-gray-50 border border-gray-200 rounded px-2 py-1 text-[11px] font-mono">
            <Globe className="w-3.5 h-3.5 text-gray-400" />
            <button
              onClick={() => setLanguage("en")}
              className={`px-1.5 py-0.5 rounded-sm cursor-pointer hover:text-[#FF6B52] transition-colors font-medium ${language === "en" ? "bg-white text-[#FF6B52] font-extrabold border border-gray-100" : "text-gray-400"}`}
            >
              EN
            </button>
            <span className="text-gray-300">/</span>
            <button
              onClick={() => setLanguage("zh")}
              className={`px-1.5 py-0.5 rounded-sm cursor-pointer hover:text-[#FF6B52] transition-colors font-medium ${language === "zh" ? "bg-white text-[#FF6B52] font-extrabold border border-gray-100" : "text-gray-400"}`}
            >
              中文
            </button>
          </div>
        </div>
        <div className="font-mono text-xs text-[#B5B5B5] space-y-1 text-left sm:text-right">
          <div className="flex items-center sm:justify-end gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{t.march2013}</span>
          </div>
          <div className="flex items-center sm:justify-end gap-2.5 text-[10px] mt-1 text-[#CCCCCC]">
            <span>{t.ivanZhao}</span>
            <span>•</span>
            <span>{t.toEladGil}</span>
          </div>
        </div>
      </div>

      {/* Main Core: Illustration & Philosophical Quote */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 my-10 max-w-6xl mx-auto w-full">
        {/* Hand Axe Sketch Image */}
        <div className="w-full md:w-1/2 flex justify-center items-center relative group">
          <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center bg-[#FAFAFA] border border-gray-100 p-4 transition-all duration-500 hover:border-[#FF6B52]">
            {/* Minimal crop markers to resemble an elite blueprint draft */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gray-300"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gray-300"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gray-300"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gray-300"></div>
            
            <img
              src={handAxeImg}
              alt="Stone Tool - Knapped Flint Hand Axe Sketch"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain filter grayscale select-none transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          {/* Caption */}
          <span className="absolute -bottom-8 font-mono text-[9px] text-[#CCCCCC] tracking-widest uppercase text-center w-full">
            {t.fig1Caption}
          </span>
        </div>

        {/* Serif Quote & Pitch Summary */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left space-y-8">
          <blockquote className="font-serif italic text-2xl md:text-3xl lg:text-[38px] leading-relaxed text-[#1A1A1A] font-light whitespace-pre-line">
            {t.quote}
          </blockquote>
          
          <div className="space-y-4">
            <h1 className="font-sans text-xl md:text-2xl font-bold tracking-tight text-[#FF6B52] uppercase">
              {t.heroTitle}
            </h1>
            <p className="font-sans text-[#1A1A1A] text-base md:text-lg max-w-lg leading-relaxed font-light">
              {t.heroDesc}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4 text-xs font-mono text-[#CCCCCC]">
            <a href="mailto:ivan.h.zhao@gmail.com" className="flex items-center gap-1.5 hover:text-[#FF6B52] transition-colors">
              <Mail className="w-3.5 h-3.5" /> ivan.h.zhao@gmail.com
            </a>
            <span>•</span>
            <span className="flex items-center gap-1.5 hover:text-[#FF6B52] transition-colors">
              <Phone className="w-3.5 h-3.5" /> 415-278-1666
            </span>
          </div>
        </div>
      </div>

      {/* Hero Footer */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 max-w-6xl mx-auto w-full pt-6 border-t border-gray-50 text-[11px] font-mono text-[#B5B5B5] tracking-wide">
        <span className="text-[#FF6B52] font-semibold animate-pulse">{t.scrollDown}</span>
        <button 
          onClick={() => goToSection("problem")}
          className="group flex items-center gap-1.5 hover:text-[#FF6B52] transition-colors cursor-pointer"
        >
          <span>{t.problemBtn}</span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-1" />
        </button>
      </div>
    </section>
  );
}

