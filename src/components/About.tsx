import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  X,
} from 'lucide-react';
import { ContactInfo, editorialVisualAssets, initialContactInfo } from '../data/officeData';

interface AboutProps {
  contactInfo?: ContactInfo;
}

const SLIDE_TRANSLATE_CLASSES = [
  'translate-x-0',
  '-translate-x-full',
  '-translate-x-[200%]',
  '-translate-x-[300%]',
  '-translate-x-[400%]',
  '-translate-x-[500%]',
];

export const About: React.FC<AboutProps> = ({ contactInfo = initialContactInfo }) => {
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [activeOfficePhoto, setActiveOfficePhoto] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);

  const officePhotos = [
    {
      src: editorialVisualAssets.facadeReal,
      alt: 'Fachada da sede da Advocacia Nicolau em Guarapuava, PR',
      caption: 'Fachada da Sede',
      objectPosition: 'object-[center_42%]',
    },
    {
      src: editorialVisualAssets.facadeSign,
      alt: 'Placa institucional na fachada da Advocacia Nicolau com registro dos sócios',
      caption: 'Placa Institucional',
      objectPosition: 'object-[center_48%]',
    },
    {
      src: editorialVisualAssets.receptionDetails,
      alt: 'Recepção da Advocacia Nicolau em Guarapuava, PR',
      caption: 'Recepção da Sede',
      objectPosition: 'object-[center_58%]',
    },
    {
      src: editorialVisualAssets.receptionMarble,
      alt: 'Recepção e sala de espera da Advocacia Nicolau em Guarapuava, PR',
      caption: 'Sala de Espera',
      objectPosition: 'object-[center_58%]',
    },
    {
      src: editorialVisualAssets.consultationRoom,
      alt: 'Sala de atendimento com emblema institucional AN Advocacia Nicolau Desde 1978',
      caption: 'Sala de Atendimento',
      objectPosition: 'object-[center_50%]',
    },
    {
      src: editorialVisualAssets.meetingRoom,
      alt: 'Sala de reuniões da Advocacia Nicolau em Guarapuava, PR',
      caption: 'Sala de Reuniões',
      objectPosition: 'object-[center_52%]',
    },
  ];

  const handlePrevPhoto = () => {
    setActiveOfficePhoto((prev) => (prev - 1 + officePhotos.length) % officePhotos.length);
  };

  const handleNextPhoto = () => {
    setActiveOfficePhoto((prev) => (prev + 1) % officePhotos.length);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        handleNextPhoto();
      } else {
        handlePrevPhoto();
      }
    }
  };

  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumberDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a Advocacia Nicolau sobre os serviços do escritório.'
  )}`;

  const slideTranslateClass = SLIDE_TRANSLATE_CLASSES[activeOfficePhoto] || 'translate-x-0';

  return (
    <section
      id="sobre"
      className="relative z-10 py-16 lg:py-20 bg-[#1E1712] text-[#FAF8F4] overflow-hidden border-t border-[#B89554]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Single-Photo Office Carousel */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="max-w-[460px] mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-[#B89554]/30 bg-[#140F0C] shadow-lg">
              <div
                className="relative w-full aspect-[4/5] overflow-hidden bg-[#100C09]"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {/* Sliding horizontal track showing one photo at a time */}
                <div
                  className={`flex h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none ${slideTranslateClass}`}
                >
                  {officePhotos.map((photo, idx) => (
                    <div
                      key={photo.caption}
                      aria-hidden={idx !== activeOfficePhoto}
                      className="w-full h-full shrink-0 bg-[#100C09]"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={960}
                        height={1280}
                        className={`w-full h-full object-cover ${photo.objectPosition}`}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.src = editorialVisualAssets.receptionMarble;
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Previous / Next side arrows */}
                <button
                  type="button"
                  onClick={handlePrevPhoto}
                  aria-label="Foto anterior do escritório"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#140F0C]/75 hover:bg-[#17130F] text-[#FAF8F4] hover:text-[#D6B779] border border-[#B89554]/40 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBA86B]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNextPhoto}
                  aria-label="Próxima foto do escritório"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#140F0C]/75 hover:bg-[#17130F] text-[#FAF8F4] hover:text-[#D6B779] border border-[#B89554]/40 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBA86B]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial History Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center items-start order-1 lg:order-2">
            <div className="flex items-center gap-3.5 mb-5">
              <span
                className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#CBA86B] font-semibold"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                O ESCRITÓRIO
              </span>
              <span className="w-16 sm:w-24 h-[1.5px] bg-[#CBA86B]/60" />
            </div>

            <h2
              className="text-3xl sm:text-5xl lg:text-[3.15rem] text-[#FAF8F4] font-normal leading-[1.12] mb-6 tracking-normal"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                textWrap: 'balance',
              }}
            >
              Uma trajetória de<br />
              <span className="text-[#CBA86B] italic font-normal">mais de quatro décadas.</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-[#FAF8F4]/85 font-light leading-relaxed mb-8 max-w-xl">
              <p>
                O Escritório de Advocacia Nicolau foi fundado em 1978, na cidade de Guarapuava,
                Paraná, e possui uma trajetória consolidada na prestação de serviços jurídicos,
                pautada pela seriedade, ética, comprometimento e dedicação à defesa dos interesses de
                seus clientes.
              </p>
              <p>
                Nossa proposta é aliar a tradição de um escritório com décadas de história a uma
                atuação jurídica atualizada, técnica e estratégica nas esferas do Direito Criminal,
                Direito Civil e Direito de Família.
              </p>
            </div>

            {/* Clean Architectural Foundation Strip */}
            <div className="w-full max-w-xl grid grid-cols-2 gap-6 py-5 mb-8 border-y border-[#B89554]/25">
              <div>
                <span
                  className="block text-2xl sm:text-3xl font-normal text-[#D6B779]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Desde 1978
                </span>
                <span className="text-xs text-[#FAF8F4]/75 font-light">
                  Atuação jurídica tradicional
                </span>
              </div>
              <div>
                <span
                  className="block text-2xl sm:text-3xl font-normal text-[#D6B779]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Guarapuava
                </span>
                <span className="text-xs text-[#FAF8F4]/75 font-light">
                  Paraná
                </span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setIsHistoryModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#CBA86B] hover:bg-[#D6B779] text-[#17130F] text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer group shadow-lg hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBA86B]"
              >
                <span>Saiba mais sobre nossa história</span>
                <ArrowRight className="w-4 h-4 text-[#17130F] group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* History Details Modal rendered in document.body */}
      {isHistoryModalOpen &&
        createPortal(
          <div
            onClick={() => setIsHistoryModalOpen(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#FFFFFF] text-[#17130F] border border-[#B89554] p-6 sm:p-10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setIsHistoryModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-[#17130F]/70 hover:text-[#17130F] focus:outline-none cursor-pointer"
                aria-label="Fechar história"
              >
                <X className="w-5 h-5" />
              </button>

              <span
                className="text-xs uppercase tracking-[0.25em] text-[#8C6F36] font-semibold"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                DESDE 1978 · GUARAPUAVA/PR
              </span>

              <h3
                className="text-2xl sm:text-3xl font-serif text-[#17130F] mt-2 mb-6"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Mais de 4 Décadas de Tradição e Excelência
              </h3>

              <div className="space-y-4 text-sm sm:text-base text-[#2E2721] font-normal leading-relaxed border-t border-[#B89554]/30 pt-6">
                <p>
                  Fundado pelo Dr. Miguel Nicolau Junior em 1978, o escritório iniciou suas atividades
                  em uma época de grandes transformações sociojurídicas no Paraná. Desde o início, a
                  banca se pautou pela atuação combativa na advocacia criminal e na proteção dos direitos
                  civis e das famílias da região centro-sul paranaense.
                </p>
                <p>
                  Ao longo de sua história, o escritório construiu sua identidade profissional com base
                  na atuação jurídica responsável, no atendimento personalizado e no acompanhamento
                  cuidadoso de cada demanda.
                </p>
                <p>
                  Hoje, combinamos o legado de quase meio século de tradição e ética forense com uma
                  atuação técnica personalizada, assegurando seriedade e rigor em cada caso confiado
                  à nossa equipe.
                </p>
              </div>

              <div className="pt-6 border-t border-[#B89554]/25 flex flex-wrap items-center justify-end gap-3 mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsHistoryModalOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#CBA86B] text-[#17130F] text-xs uppercase tracking-widest rounded-full font-semibold hover:bg-[#D6B779] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Falar pelo WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsHistoryModalOpen(false)}
                  className="px-6 py-2.5 bg-[#17130F] text-[#FAF8F4] text-xs uppercase tracking-widest rounded-full font-medium hover:bg-[#8C6F36] transition-colors cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
