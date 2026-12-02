import React from 'react';
import { ContactInfo, initialContactInfo } from '../data/officeData';

interface PracticeAreasProps {
  contactInfo?: ContactInfo;
  onSelectAreaPage?: (areaId: string) => void;
  onSelectAreaForContact?: (areaTitle: string) => void;
}

export const PracticeAreas: React.FC<PracticeAreasProps> = () => {
  return (
    <section
      id="areas"
      className="py-12 lg:py-16 bg-[#FAF7F2] text-[#17130F] overflow-hidden relative z-10 border-b border-[#B89554]/20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3.5 mb-3.5">
            <span className="w-12 sm:w-20 h-[1px] bg-[#8C6F36]/55" />
            <span
              className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#8C6F36] font-semibold"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              ÁREAS DE ATUAÇÃO
            </span>
            <span className="w-12 sm:w-20 h-[1px] bg-[#8C6F36]/55" />
          </div>

          <h2
            className="text-3xl sm:text-5xl lg:text-[3.1rem] font-normal leading-[1.15] mb-4 text-[#17130F] max-w-3xl"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              textWrap: 'balance',
            }}
          >
            Atuação em Direito{' '}
            <span className="text-[#8C6F36] italic font-normal">
              Criminal, Civil e de Família.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#282019]/85 font-light leading-relaxed max-w-2xl">
            O escritório atua especialmente em três grandes áreas do Direito, combinando mais de
            quatro décadas de experiência forense com atendimento personalizado e rigor técnico.
          </p>
        </div>
      </div>
    </section>
  );
};

export const _unusedDefaultContact = initialContactInfo;
