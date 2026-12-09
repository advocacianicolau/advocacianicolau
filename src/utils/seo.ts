import { AnnouncementItem, ContactInfo, Lawyer } from '../data/officeData';

export const SITE_URL = 'https://advocacianicolau.com.br';
export const OG_IMAGE_URL = `${SITE_URL}/og-advocacia-nicolau.jpg`;
export const LOGO_URL = `${SITE_URL}/favicon-512x512.png`;

export type SeoViewType =
  | 'institutional'
  | 'publications'
  | 'publication-detail'
  | 'lawyer-detail'
  | 'admin';

interface ApplySeoParams {
  view: SeoViewType;
  contactInfo: ContactInfo;
  lawyersList: Lawyer[];
  activeLawyer?: Lawyer | null;
  activePublication?: AnnouncementItem | null;
}

const HOME_TITLE = 'Advocacia Nicolau | Escritório de Advocacia em Guarapuava PR';
const HOME_DESCRIPTION =
  'Conheça a Advocacia Nicolau, escritório de advocacia em Guarapuava – PR. Atuação nas áreas criminal, cível e de família. Entre em contato.';

const HOME_KEYWORDS = [
  'advogado em Guarapuava',
  'advogado em Guarapuava PR',
  'escritório de advocacia em Guarapuava',
  'escritorio de advocacia em Guarapuava',
  'advocacia em Guarapuava PR',
  'advogados em Guarapuava Paraná',
  'escritório jurídico em Guarapuava',
  'advogado criminalista em Guarapuava',
  'advogado criminal em Guarapuava',
  'defesa criminal em Guarapuava',
  'advogado para processo criminal em Guarapuava',
  'advogado civil em Guarapuava',
  'advogado de direito civil em Guarapuava',
  'advogado para ação judicial em Guarapuava',
  'advogado de família em Guarapuava',
  'advogado para divórcio em Guarapuava',
  'advogado para pensão alimentícia em Guarapuava',
  'advogado para guarda de filhos em Guarapuava',
  'Advocacia Nicolau',
].join(', ');

const truncateMeta = (text: string, maxLength = 158): string => {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength - 1).trimEnd()}…`;
};

const upsertMetaTag = (
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string
) => {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attributeName}="${attributeValue}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attributeName, attributeValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLinkTag = (rel: string, href: string) => {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const upsertJsonLdGraph = (graph: Record<string, unknown>[]) => {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('seo-jsonld-graph') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'seo-jsonld-graph';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
};

const buildOrganizationAndPersonsGraph = (
  contactInfo: ContactInfo,
  lawyersList: Lawyer[]
): Record<string, unknown>[] => {
  const sameAsUrls = [
    contactInfo.instagramUrl?.trim(),
    contactInfo.googleProfileUrl?.trim(),
  ].filter((url): url is string => Boolean(url && url.startsWith('http')));

  const personSchemas: Record<string, unknown>[] = lawyersList.map((lawyer) => ({
    '@type': 'Person',
    '@id': `${SITE_URL}/advogado/${encodeURIComponent(lawyer.id)}#person`,
    name: lawyer.name,
    jobTitle: lawyer.role,
    identifier: lawyer.oab,
    url: `${SITE_URL}/advogado/${encodeURIComponent(lawyer.id)}`,
    worksFor: { '@id': `${SITE_URL}/#organization` },
    workLocation: {
      '@type': 'Place',
      name: `Advocacia Nicolau — ${contactInfo.city}/${contactInfo.state}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: contactInfo.address,
        addressLocality: contactInfo.city,
        addressRegion: 'PR',
        postalCode: contactInfo.cep,
        addressCountry: 'BR',
      },
    },
    knowsAbout: ['Direito Criminal', 'Direito Civil', 'Direito de Família'],
  }));

  const organizationSchema: Record<string, unknown> = {
    '@type': ['LegalService', 'Organization'],
    '@id': `${SITE_URL}/#organization`,
    name: 'Advocacia Nicolau',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    image: OG_IMAGE_URL,
    description:
      'Escritório de advocacia fundado em 1978 em Guarapuava, Paraná, com atuação em Direito Criminal, Direito Civil e Direito de Família.',
    foundingDate: '1978',
    telephone: '+55-42-3623-1748',
    email: contactInfo.email || 'advocacianicolau@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contactInfo.address,
      addressLocality: contactInfo.city,
      addressRegion: 'PR',
      postalCode: contactInfo.cep,
      addressCountry: 'BR',
    },
    areaServed: {
      '@type': 'City',
      name: 'Guarapuava',
      containedInPlace: {
        '@type': 'State',
        name: 'Paraná',
        containedInPlace: {
          '@type': 'Country',
          name: 'Brasil',
        },
      },
    },
    hasMap: contactInfo.googleMapsPlaceUrl || 'https://share.google/YY8BFj1KDYkBx1t9E',
    sameAs: sameAsUrls,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '11:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '13:00',
        closes: '17:00',
      },
    ],
    knowsAbout: ['Direito Criminal', 'Direito Civil', 'Direito de Família'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Áreas de Atuação Jurídica — Guarapuava PR',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Direito Criminal em Guarapuava',
            areaServed: 'Guarapuava, PR',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Direito Civil em Guarapuava',
            areaServed: 'Guarapuava, PR',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Direito de Família em Guarapuava',
            areaServed: 'Guarapuava, PR',
          },
        },
      ],
    },
    member: lawyersList.map((l) => ({
      '@id': `${SITE_URL}/advogado/${encodeURIComponent(l.id)}#person`,
    })),
  };

  const websiteSchema: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Advocacia Nicolau',
    description: HOME_DESCRIPTION,
    inLanguage: 'pt-BR',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return [organizationSchema, websiteSchema, ...personSchemas];
};

export const applySeoForRoute = ({
  view,
  contactInfo,
  lawyersList,
  activeLawyer,
  activePublication,
}: ApplySeoParams) => {
  if (typeof document === 'undefined') return;

  const baseGraph = buildOrganizationAndPersonsGraph(contactInfo, lawyersList);

  let title = HOME_TITLE;
  let description = HOME_DESCRIPTION;
  let keywords = HOME_KEYWORDS;
  let canonicalUrl = `${SITE_URL}/`;
  let robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  let ogType = 'website';
  let ogImage = OG_IMAGE_URL;
  let ogImageAlt = 'Advocacia Nicolau — Escritório de Advocacia em Guarapuava, PR desde 1978';

  const breadcrumbItems: Array<{ name: string; item: string }> = [
    { name: 'Início', item: `${SITE_URL}/` },
  ];

  const extraSchemas: Record<string, unknown>[] = [];

  if (view === 'publications') {
    title = 'Publicações Jurídicas | Advocacia Nicolau em Guarapuava PR';
    description =
      'Artigos jurídicos, notícias e comunicados da Advocacia Nicolau em Guarapuava – PR sobre Direito Criminal, Direito Civil e Direito de Família.';
    keywords = `${HOME_KEYWORDS}, artigos jurídicos Guarapuava, publicações Advocacia Nicolau`;
    canonicalUrl = `${SITE_URL}/publicacoes`;
    breadcrumbItems.push({ name: 'Publicações', item: canonicalUrl });
  } else if (view === 'lawyer-detail' && activeLawyer) {
    const titleRole = activeLawyer.role.toLowerCase().includes('advogada')
      ? 'Advogada em Guarapuava PR'
      : 'Advogado em Guarapuava PR';
    title = `${activeLawyer.name} (${activeLawyer.oab}) | ${titleRole}`;
    description = truncateMeta(
      `${activeLawyer.name} (${activeLawyer.oab}), ${activeLawyer.role} da Advocacia Nicolau em Guarapuava – PR. Atuação em Direito Criminal, Civil e de Família.`
    );
    keywords = `${activeLawyer.name}, ${activeLawyer.oab}, advogado em Guarapuava, advogados em Guarapuava Paraná, Advocacia Nicolau`;
    canonicalUrl = `${SITE_URL}/advogado/${encodeURIComponent(activeLawyer.id)}`;
    ogType = 'profile';
    ogImageAlt = `${activeLawyer.name} — ${activeLawyer.role} da Advocacia Nicolau em Guarapuava, PR`;

    breadcrumbItems.push(
      { name: 'Nossa Equipe', item: `${SITE_URL}/#equipe` },
      { name: activeLawyer.name, item: canonicalUrl }
    );

    extraSchemas.push({
      '@type': 'ProfilePage',
      '@id': `${canonicalUrl}#profilepage`,
      url: canonicalUrl,
      name: title,
      mainEntity: { '@id': `${canonicalUrl}#person` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    });
  } else if (view === 'publication-detail' && activePublication) {
    title = `${truncateMeta(activePublication.title, 48)} | Advocacia Nicolau`;
    description = truncateMeta(
      activePublication.excerpt ||
        `${activePublication.title} — Conteúdo informativo da Advocacia Nicolau em Guarapuava, PR.`
    );
    keywords = `${activePublication.tag}, advogado em Guarapuava, ${HOME_KEYWORDS}`;
    canonicalUrl = `${SITE_URL}/publicacao/${encodeURIComponent(activePublication.id)}`;
    ogType = 'article';
    ogImageAlt = activePublication.title;

    breadcrumbItems.push(
      { name: 'Publicações', item: `${SITE_URL}/publicacoes` },
      { name: activePublication.title, item: canonicalUrl }
    );

    extraSchemas.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: activePublication.title,
      description,
      articleSection: activePublication.tag,
      inLanguage: 'pt-BR',
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      author: {
        '@type': 'Organization',
        name: activePublication.author || 'Advocacia Nicolau',
        '@id': `${SITE_URL}/#organization`,
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
      image: OG_IMAGE_URL,
    });
  } else if (view === 'admin') {
    title = 'Painel Administrativo | Advocacia Nicolau';
    description = 'Área administrativa privada da Advocacia Nicolau.';
    canonicalUrl = `${SITE_URL}/admin`;
    robots = 'noindex, nofollow';
  }

  const webPageSchema: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };

  const breadcrumbSchema: Record<string, unknown> = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbItems.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };

  document.title = title;
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'keywords', keywords);
  upsertMetaTag('name', 'robots', robots);
  upsertLinkTag('canonical', canonicalUrl);

  // Open Graph
  upsertMetaTag('property', 'og:type', ogType);
  upsertMetaTag('property', 'og:site_name', 'Advocacia Nicolau');
  upsertMetaTag('property', 'og:locale', 'pt_BR');
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:image', ogImage);
  upsertMetaTag('property', 'og:image:alt', ogImageAlt);

  // Twitter / X Cards
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', ogImage);
  upsertMetaTag('name', 'twitter:image:alt', ogImageAlt);

  if (view === 'admin') {
    upsertJsonLdGraph([webPageSchema]);
  } else {
    upsertJsonLdGraph([...baseGraph, webPageSchema, breadcrumbSchema, ...extraSchemas]);
  }
};
