/**
 * Configuration centrale du site.
 * TOUT ce qui doit être mis à jour avant impression du QR code est ici :
 * email de contact, réseaux sociaux, URL de production.
 */
export const siteConfig = {
  /** URL de production : sert aux liens absolus, au sitemap et aux partages. */
  url: "https://bagrain.fr",

  /**
   * Email de contact public, affiché en pied de page (les mentions légales
   * et la politique de confidentialité y renvoient). Boîte Hostinger,
   * redirigée vers la boîte personnelle.
   */
  contactEmail: "contact@bagrain.fr",

  /**
   * Emails envoyés par le site via Resend (formulaires).
   * `from` doit rester une adresse du domaine vérifié dans Resend.
   */
  mail: {
    from: "BAGRAIN <contact@bagrain.fr>",
    notifyTo: "l.bembekoff@gmail.com",
  },

  /** Réseaux sociaux — laisser vide ("") pour masquer le lien. */
  socials: {
    linkedin: "",
    instagram: "",
  },
} as const;
