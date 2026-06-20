import React, { useState } from "react";
import { Send, CheckCircle, Mail, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function BetaCTA() {
  const { language, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section id="cta" className="slide-section py-24 px-6 md:px-16 lg:px-24 bg-white border-t border-gray-100 flex flex-col justify-between select-none">
      
      {/* Top CTA area */}
      <div className="max-w-4xl mx-auto w-full text-center space-y-10 my-auto">
        <span className="font-sans text-xs font-bold text-[#B5B5B5] tracking-widest block uppercase">
          {t.ctaEyebrow}
        </span>
        
        <h2 className="font-sans text-4xl md:text-6xl font-extrabold tracking-tight text-[#1A1A1A] leading-none">
          {language === "zh" ? (
            <>和我们一起，<span className="text-[#FF6B52]">让软件民主化。</span></>
          ) : (
            <>Help us <span className="text-[#FF6B52]">democratize</span> software.</>
          )}
        </h2>

        <p className="font-sans text-base text-[#B5B5B5] max-w-lg mx-auto font-light leading-relaxed">
          {t.ctaSub}
        </p>

        {/* Minimal subscription / RSVP box */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center items-stretch gap-3 max-w-md mx-auto pt-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={language === "zh" ? "输入您的工作电子邮箱..." : "Enter your professional email..."}
              className="bg-white border-b border-gray-300 focus:border-[#FF6B52] outline-none px-4 py-3 text-sm font-sans flex-grow transition-all"
            />
            
            <button
              type="submit"
              className="bg-[#FF6B52] cursor-pointer text-white px-8 py-3.5 text-xs font-sans font-bold uppercase tracking-wider hover:bg-[#ff5538] transition-colors shadow-none rounded-none"
            >
              {t.requestBetaInvBtn}
            </button>
          </form>
        ) : (
          <div className="border border-green-200 bg-green-50/20 max-w-md mx-auto p-4 flex items-center justify-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
            <div className="text-left">
              <span className="font-sans text-xs font-bold text-green-800 block">{t.submitFormSuccess}</span>
              <span className="font-sans text-[10px] text-green-600">{t.submitFormSuccessSub}</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer Area with pitch details */}
      <div className="max-w-6xl mx-auto w-full border-t border-gray-100 pt-12 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-end text-[11px] font-sans text-[#B5B5B5] leading-relaxed">
        
        {/* Left Column */}
        <div className="space-y-3">
          <div className="flex items-center gap-1 text-[#FF6B52] font-extrabold text-xs">
            notion
          </div>
          <p className="max-w-md">
            {t.preSeedEditorialTranslation}
          </p>
          <p className="text-[#CCCCCC]">
            {t.notionLabsCopyright}
          </p>
        </div>

        {/* Right Column */}
        <div className="space-y-3 text-left md:text-right font-sans">
          <div className="flex md:justify-end gap-1.5 items-center">
            <MapPin className="w-3 h-3 text-gray-300" />
            <span>{t.missionDistrict}</span>
          </div>
          <div>
            <span>{t.contactCoreTeam}</span>
            <a href="mailto:ivan.h.zhao@gmail.com" className="text-black hover:text-[#FF6B52] transition-colors underline ml-1">
              ivan.h.zhao@gmail.com
            </a>
          </div>
          <div className="text-[#CCCCCC]">
            {language === "zh" ? "“向着民主化迈进。”" : "“To democratization.”"}
          </div>
        </div>

      </div>

    </section>
  );
}
