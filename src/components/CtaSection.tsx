import React from 'react';
import { MapPin } from 'lucide-react';
import { ContactInfo, editorialVisualAssets } from '../data/officeData';

interface CtaSectionProps {
  contactInfo: ContactInfo;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ contactInfo }) => {
  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumberDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a Advocacia Nicolau a respeito de uma consulta jurídica.'
  )}`;

  return (
    <section className="relative bg-[#16120E] text-[#FAF8F4] overflow-hidden border-t border-[#B89554]/25">
      {/* Subtle architectural real-office background with clean matte gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={editorialVisualAssets.receptionMarble}
          alt="Recepção do escritório Advocacia Nicolau em Guarapuava, Paraná"
          width={960}
          height={1280}
          className="w-full h-full object-cover object-[center_55%] filter brightness-[0.35] contrast-[1.02]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16120E]/85 via-[#16120E]/92 to-[#16120E]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
          <div className="flex flex-col text-left">
            <h2
              className="text-2xl sm:text-3xl lg:text-[2rem] text-[#FAF8F4] font-normal leading-[1.2] mb-1.5"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
              }}
            >
              Estamos à disposição para atendê-lo.
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F4]/80 font-light leading-relaxed max-w-xl">
              Entre em contato com nossa equipe para informações e agendamento de atendimento.
            </p>
          </div>

          <div className="flex flex-col items-center lg:items-end justify-center gap-2 shrink-0 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 bg-[#CBA86B] hover:bg-[#D6B779] text-[#17130F] font-semibold text-xs sm:text-sm tracking-wide rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.991.542 1.777.814 2.801.814 3.181 0 5.766-2.587 5.766-5.766.001-3.181-2.585-5.766-5.771-5.766zm6.84 5.766c-.001 3.771-3.069 6.839-6.84 6.839-1.208 0-2.336-.316-3.32-.864l-3.711.973.99-3.621c-.604-.997-.959-2.164-.959-3.327.001-3.771 3.069-6.84 6.84-6.84 3.77 0 6.84 3.069 6.84 6.84z" />
              </svg>
              <span>Fale conosco pelo WhatsApp</span>
            </a>

            <div className="flex items-center gap-1.5 text-xs text-[#FAF8F4]/75 pt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#CBA86B]" />
              <span className="text-xs tracking-wider text-[#FAF8F4]/75 font-normal">
                Guarapuava – PR
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
