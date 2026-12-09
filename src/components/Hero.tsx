import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ContactInfo,
  HeroSettings,
  editorialVisualAssets,
  initialContactInfo,
  initialHeroSettings,
} from '../data/officeData';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick?: () => void;
  heroSettings?: HeroSettings;
  contactInfo?: ContactInfo;
}

export const Hero: React.FC<HeroProps> = ({
  heroSettings = initialHeroSettings,
  contactInfo = initialContactInfo,
}) => {
  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumberDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de entrar em contato com a Advocacia Nicolau.'
  )}`;
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const fullText = heroSettings.sloganHighlight || 'a sua causa.';
    let currentIdx = 0;
    setTypedText('');
    setIsTyping(true);

    const timer = setInterval(() => {
      currentIdx++;
      setTypedText(fullText.slice(0, currentIdx));
      if (currentIdx >= fullText.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, 85);

    return () => clearInterval(timer);
  }, [heroSettings.sloganHighlight]);

  return (
    <section
      id="inicio"
      className="relative z-10 bg-[#17130F] pt-36 sm:pt-40 lg:pt-48 xl:pt-52 pb-12 sm:pb-16 lg:pb-20 overflow-hidden border-b border-[#B89554]/20"
    >
      {/* Background: Architectural Columns in Warm Golden Light */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={editorialVisualAssets.heroColumns}
          alt="Colunas arquitetônicas iluminadas — Advocacia Nicolau, escritório de advocacia em Guarapuava, Paraná"
          width={1199}
          height={1312}
          className="w-full h-full object-cover object-[68%_60%] lg:object-[center_62%]"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[#17130F]/30 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17130F]/90 via-[#17130F]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/85 via-transparent to-[#17130F]/45" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-2 pb-2 sm:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Hero Text Content */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="flex items-center gap-3.5 mb-4">
              <span
                className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#CBA86B] font-semibold"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                {heroSettings.kicker}
              </span>
              <span className="w-16 sm:w-24 h-[1px] bg-[#CBA86B]/55" />
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] text-[#FAF8F4] font-normal leading-[1.08] mb-5 tracking-normal"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                textWrap: 'balance',
              }}
            >
              {heroSettings.sloganPart1}
              <br />
              {heroSettings.sloganPart2}
              <br />
              <span className="text-[#CBA86B] italic font-normal inline-block">
                {typedText}
                <span
                  className={`inline-block w-[2px] h-[0.78em] bg-[#CBA86B] ml-1.5 align-middle ${
                    isTyping ? 'opacity-100' : 'opacity-65'
                  }`}
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[1.08rem] text-[#FAF8F4]/85 leading-relaxed font-light max-w-xl mb-8">
              {heroSettings.subtitle}
            </p>

            {/* Primary CTA Button (Clean, restrained institutional treatment) */}
            <div className="flex flex-col items-start gap-7">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#CBA86B] hover:bg-[#D6B779] text-[#17130F] text-xs sm:text-sm font-semibold tracking-[0.06em] uppercase transition-colors duration-200 cursor-pointer group"
              >
                <span>Entre em contato</span>
                <ArrowRight className="w-4 h-4 text-[#17130F] group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>

              {/* Restrained Typographic Foundation Mark */}
              <div className="pt-5 border-t border-[#B89554]/30 flex flex-col">
                <span
                  className="text-[10px] tracking-[0.25em] uppercase text-[#D6B779] font-medium"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  DESDE
                </span>
                <span
                  className="text-3xl sm:text-4xl font-serif font-normal text-[#FAF8F4] leading-none my-1 tracking-wider tabular-nums"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  1978
                </span>
                <span
                  className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-[#FAF8F4]/75 font-medium"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  GUARAPUAVA / PR
                </span>
              </div>
            </div>
          </div>

          {/* Right Column kept unobstructed */}
          <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

