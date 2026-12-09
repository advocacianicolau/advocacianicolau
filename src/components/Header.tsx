import React, { useState } from 'react';
import { Logo } from './Logo';
import { MessageSquare, Menu, X } from 'lucide-react';
import { ContactInfo } from '../data/officeData';

interface HeaderProps {
  contactInfo: ContactInfo;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPublicationsPage?: () => void;
  onOpenAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  contactInfo,
  activeSection,
  onNavigate,
  onOpenAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumberDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a equipe da Advocacia Nicolau.'
  )}`;

  // Left of centered logo: Início | O Escritório | Nossa Equipe
  const leftNavLinks = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'O Escritório' },
    { id: 'equipe', label: 'Nossa Equipe' },
  ];

  // Right of centered logo: Áreas de Atuação | Publicações | Contato
  const rightNavLinks = [
    { id: 'areas', label: 'Áreas de Atuação' },
    { id: 'publicacoes', label: 'Publicações' },
    { id: 'contato', label: 'Contato' },
  ];

  const allNavLinks = [
    ...leftNavLinks,
    ...rightNavLinks,
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-40 py-3 sm:py-4 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#17130F]/90 via-[#17130F]/65 to-transparent">
      <div className="w-full max-w-7xl mx-auto">
        {/* Desktop & Laptop Layout: Left links | Center Official Logo | Right links */}
        <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center gap-4 xl:gap-8 w-full">
          {/* Left Session Links */}
          <nav aria-label="Navegação principal esquerda" className="flex items-center justify-end gap-4 xl:gap-6 text-xs xl:text-[13.5px] tracking-[0.04em] font-medium">
            {leftNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.id === 'inicio' ? '/' : `/#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative py-1.5 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#FAF8F4] font-semibold'
                      : 'text-[#FAF8F4]/80 hover:text-[#CBA86B]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#CBA86B]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Center: Official Golden Logo */}
          <div className="flex items-center justify-center px-2 xl:px-4 shrink-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('inicio');
              }}
              className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B89554] cursor-pointer transition-opacity hover:opacity-90"
              aria-label="Advocacia Nicolau - Voltar ao início"
            >
              <Logo variant="gold" size="lg" />
            </a>
          </div>

          {/* Right Session Links */}
          <nav aria-label="Navegação principal direita" className="flex items-center justify-start gap-4 xl:gap-6 text-xs xl:text-[13.5px] tracking-[0.04em] font-medium">
            {rightNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative py-1.5 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#FAF8F4] font-semibold'
                      : 'text-[#FAF8F4]/80 hover:text-[#CBA86B]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#CBA86B]" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Mobile & Tablet Header with Centered Large Logo */}
        <div className="flex lg:hidden items-center justify-between">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp"
            className="p-2.5 text-[#CBA86B] border border-[#B89554]/50 rounded-full hover:bg-[#B89554]/20 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
          </a>

          {/* Centered Large Logo on mobile */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('inicio');
            }}
            className="cursor-pointer"
            aria-label="Advocacia Nicolau - Página Inicial"
          >
            <Logo variant="gold" size="lg" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-[#FAF8F4] border border-[#B89554]/40 rounded-lg hover:text-[#CBA86B] hover:border-[#CBA86B] transition-colors focus-visible:outline-none"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay with all 8 Sessions */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#17130F]/98 backdrop-blur-xl border-b border-[#B89554]/30 px-6 py-8 animate-fadeIn shadow-2xl">
          <nav aria-label="Menu mobile" className="flex flex-col space-y-2.5">
            {allNavLinks.map((link) => (
              <a
                key={link.id}
                href={link.id === 'inicio' ? '/' : `/#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="text-left text-base font-medium tracking-wide text-[#FAF8F4]/90 hover:text-[#D6B779] py-2.5 border-b border-white/5 transition-colors cursor-pointer flex items-center justify-between"
              >
                <span>{link.label}</span>
                {activeSection === link.id && (
                  <span className="w-2 h-2 rounded-full bg-[#CBA86B]" />
                )}
              </a>
            ))}

            {onOpenAdmin && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="text-left text-xs tracking-wider text-[#CBA86B]/80 hover:text-[#CBA86B] py-2 border-b border-white/5 transition-colors cursor-pointer flex items-center justify-between pt-3"
              >
                <span>Painel Administrativo</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#B89554]/10 border border-[#B89554]/30">
                  Gerenciar
                </span>
              </button>
            )}

            <div className="pt-4 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2.5 w-full py-3 text-xs font-semibold tracking-wider uppercase border border-[#B89554] text-[#D6B779] hover:bg-[#B89554] hover:text-[#17130F] rounded-full transition-colors shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Fale Conosco pelo WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
