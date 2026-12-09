import React from 'react';
import { ArrowRight, MessageSquare, UserCheck } from 'lucide-react';
import {
  ContactInfo,
  Lawyer,
  editorialVisualAssets,
  initialContactInfo,
  lawyers as defaultLawyers,
} from '../data/officeData';

interface TeamProps {
  contactInfo?: ContactInfo;
  lawyersList?: Lawyer[];
  onSelectLawyer?: (lawyerId: string) => void;
  onScheduleWithLawyer?: (lawyerName: string) => void;
  onContactClick?: () => void;
}

export const Team: React.FC<TeamProps> = ({
  contactInfo = initialContactInfo,
  lawyersList = defaultLawyers,
  onSelectLawyer,
}) => {
  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumberDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com os advogados da Advocacia Nicolau.'
  )}`;

  const scheduleWhatsappUrl = `https://wa.me/${contactInfo.whatsappNumberDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de agendar um atendimento jurídico com a Advocacia Nicolau.'
  )}`;

  const handleOpenProfile = (lawyerId: string) => {
    if (onSelectLawyer) {
      onSelectLawyer(lawyerId);
    } else {
      window.location.hash = `advogado/${encodeURIComponent(lawyerId)}`;
    }
  };

  return (
    <section id="equipe" className="relative py-16 lg:py-20 bg-[#FFFFFF] text-[#17130F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Row: Editorial Intro & Official Studio Team Photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3.5 mb-4">
              <span
                className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#8C6F36] font-semibold"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                NOSSA EQUIPE
              </span>
              <span className="w-16 sm:w-24 h-[1px] bg-[#8C6F36]/50" />
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.12] mb-5 text-[#17130F]"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                textWrap: 'balance',
              }}
            >
              Conheça nossos{' '}
              <span className="text-[#8C6F36] italic font-normal">advogados.</span>
            </h2>

            <p className="text-sm sm:text-base lg:text-[1.05rem] text-[#2E2721] font-normal leading-relaxed mb-7 max-w-xl">
              O escritório de Advocacia Nicolau é integrado por profissionais que desenvolvem suas
              atividades nas áreas Criminal, Cível e de Família, pautando sua atuação pela ética,
              responsabilidade e dedicação ao exercício da advocacia.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#17130F] hover:bg-[#8C6F36] text-[#FAF8F4] text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#FAF8F4]" />
                <span>Falar com nossos advogados</span>
              </a>

              <a
                href={scheduleWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#8C6F36] text-[#17130F] hover:bg-[#8C6F36]/10 text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Agendar atendimento</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Framed Official Team Portrait */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#B89554]/30 bg-[#17130F] shadow-lg max-w-md mx-auto lg:ml-auto">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={editorialVisualAssets.team}
                  alt="Advogados sócios da Advocacia Nicolau — Escritório de advocacia em Guarapuava, Paraná"
                  width={1100}
                  height={1540}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Spacious Individual Lawyer Showcase */}
        <div className="mt-12 pt-10 border-t border-[#8C6F36]/20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span
                className="text-[11px] uppercase tracking-[0.24em] text-[#8C6F36] font-semibold block mb-1.5"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                CORPO JURÍDICO · PERFIS INDIVIDUAIS
              </span>
              <p className="text-sm text-[#4A3E36]">
                Selecione um advogado para acessar sua biografia e informações profissionais.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {lawyersList.map((lawyer) => {
              const initials = lawyer.name
                .split(' ')
                .filter((part) => part.length > 2)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase())
                .join('');

              return (
                <article
                  key={lawyer.id}
                  className="group bg-[#FAF8F4] border border-[#B89554]/30 hover:border-[#8C6F36] rounded-2xl overflow-hidden shadow-sm transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Portrait Frame */}
                    <a
                      href={`/advogado/${encodeURIComponent(lawyer.id)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenProfile(lawyer.id);
                      }}
                      aria-label={`Ver perfil e biografia de ${lawyer.name}`}
                      className="block aspect-[4/5] w-full overflow-hidden bg-[#17130F] cursor-pointer relative"
                    >
                      {lawyer.image ? (
                        <img
                          src={lawyer.image}
                          alt={`${lawyer.name} — ${lawyer.role} em Guarapuava, PR (${lawyer.oab})`}
                          width={1000}
                          height={1400}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#17130F]">
                          <div className="w-24 h-24 rounded-full border border-[#B89554]/45 flex items-center justify-center mb-5 bg-[#1E1712]">
                            <span
                              className="text-3xl font-normal text-[#D6B779] tracking-wider"
                              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                            >
                              {initials}
                            </span>
                          </div>
                          <span
                            className="text-[11px] uppercase tracking-[0.22em] text-[#D6B779]/90 font-medium block mb-1.5"
                            style={{ fontFamily: "'Cinzel', serif" }}
                          >
                            {lawyer.oab}
                          </span>
                          <span className="text-xs text-[#FAF8F4]/60 font-light max-w-[190px] leading-relaxed">
                            Fotografia profissional em atualização
                          </span>
                        </div>
                      )}
                    </a>

                    {/* Clean Unboxed Typographic Credentials */}
                    <div className="p-6 space-y-3.5">
                      <div className="border-b border-[#B89554]/20 pb-3">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#8C6F36] font-semibold mb-1.5">
                          <span style={{ fontFamily: "'Cinzel', serif" }}>{lawyer.role}</span>
                          <span aria-hidden="true" className="text-[#B89554]">·</span>
                          <span className="tabular-nums text-[#4A3E36]">{lawyer.oab}</span>
                        </div>

                        <h3
                          className="text-xl sm:text-2xl font-normal text-[#17130F] group-hover:text-[#8C6F36] transition-colors leading-snug"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          <a
                            href={`/advogado/${encodeURIComponent(lawyer.id)}`}
                            onClick={(e) => {
                              e.preventDefault();
                              handleOpenProfile(lawyer.id);
                            }}
                            className="block focus-visible:outline-none"
                          >
                            {lawyer.name}
                          </a>
                        </h3>
                      </div>

                      <p className="text-sm text-[#2E2721] font-normal leading-relaxed">
                        {lawyer.summary}
                      </p>

                      {lawyer.specialties && lawyer.specialties.length > 0 && (
                        <div className="pt-1 space-y-1.5">
                          <span className="text-[11px] uppercase tracking-[0.18em] text-[#8C6F36] font-semibold block">
                            Áreas de Atuação
                          </span>
                          <ul className="space-y-1">
                            {lawyer.specialties.slice(0, 3).map((spec, idx) => (
                              <li
                                key={idx}
                                className="text-xs sm:text-[13px] text-[#17130F]/85 font-medium flex items-start gap-2"
                              >
                                <span className="text-[#8C6F36] shrink-0">·</span>
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-1">
                    <a
                      href={`/advogado/${encodeURIComponent(lawyer.id)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenProfile(lawyer.id);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#17130F] hover:bg-[#8C6F36] text-[#FAF8F4] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <UserCheck className="w-4 h-4 text-[#D6B779] shrink-0" />
                      <span>Ver Biografia</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

