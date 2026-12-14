export type PublisherStatus = 'personne_physique_non_professionnelle' | 'personne_morale';

export interface LegalConfig {
  publisherStatus: PublisherStatus;
  publisherName: string;
  editorialEmail: string;
  hostName: string;
  hostAddress: string;
  hostContact: string;
  publicationDirector: string;
}

declare global {
  interface ImportMetaEnv {
    readonly VITE_LEGAL_PUBLISHER_STATUS?: string;
    readonly VITE_LEGAL_PUBLISHER_NAME?: string;
    readonly VITE_LEGAL_EDITORIAL_EMAIL?: string;
    readonly VITE_LEGAL_HOST_NAME?: string;
    readonly VITE_LEGAL_HOST_ADDRESS?: string;
    readonly VITE_LEGAL_HOST_CONTACT?: string;
    readonly VITE_LEGAL_PUBLICATION_DIRECTOR?: string;
    readonly [key: string]: string | boolean | undefined;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

const DEFAULT_PUBLISHER_STATUS: PublisherStatus = 'personne_physique_non_professionnelle';
const DEFAULT_PUBLISHER_NAME =
  "Éditeur indépendant — Boussole 2027 (personne physique non professionnelle, identité déclarée à l'hébergeur conformément à l'art. 6-III-2 de la LCEN)";
const DEFAULT_EDITORIAL_EMAIL = 'contact-editorial@boussole2027.example';
const DEFAULT_HOST_NAME = 'Hébergeur à renseigner via VITE_LEGAL_HOST_NAME';
const DEFAULT_HOST_ADDRESS = "Adresse de l'hébergeur à renseigner via VITE_LEGAL_HOST_ADDRESS";
const DEFAULT_HOST_CONTACT = 'Contact hébergeur à renseigner via VITE_LEGAL_HOST_CONTACT';
const DEFAULT_PUBLICATION_DIRECTOR = 'Directeur de publication (art. 6-III-2 LCEN)';

function resolvePublisherStatus(raw: string | undefined): PublisherStatus {
  const normalized = (raw ?? '').trim();
  if (normalized === 'personne_morale') {
    return 'personne_morale';
  }
  return DEFAULT_PUBLISHER_STATUS;
}

export const legalConfig: LegalConfig = {
  publisherStatus: resolvePublisherStatus(import.meta.env.VITE_LEGAL_PUBLISHER_STATUS),
  publisherName:
    (import.meta.env.VITE_LEGAL_PUBLISHER_NAME ?? '').trim() || DEFAULT_PUBLISHER_NAME,
  editorialEmail:
    (import.meta.env.VITE_LEGAL_EDITORIAL_EMAIL ?? '').trim() || DEFAULT_EDITORIAL_EMAIL,
  hostName: (import.meta.env.VITE_LEGAL_HOST_NAME ?? '').trim() || DEFAULT_HOST_NAME,
  hostAddress: (import.meta.env.VITE_LEGAL_HOST_ADDRESS ?? '').trim() || DEFAULT_HOST_ADDRESS,
  hostContact: (import.meta.env.VITE_LEGAL_HOST_CONTACT ?? '').trim() || DEFAULT_HOST_CONTACT,
  publicationDirector:
    (import.meta.env.VITE_LEGAL_PUBLICATION_DIRECTOR ?? '').trim() ||
    DEFAULT_PUBLICATION_DIRECTOR,
};
