export type LinkIconName = "github" | "x" | "linkedin" | "credly" | "email";

export interface ProfileLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly icon: LinkIconName;
  readonly external: boolean;
  readonly featured?: boolean;
  readonly dividerBefore?: boolean;
}

export interface SiteConfig {
  readonly siteUrl: string;
  readonly siteName: string;
  readonly title: string;
  readonly description: string;
  readonly author: {
    readonly fullName: string;
    readonly firstName: string;
    readonly lastName: string;
    readonly username: string;
    readonly jobTitle: string;
    readonly email: string;
    readonly location: string;
    readonly companyName: string;
    readonly companyUrl: string;
    readonly credlyUrl: string;
    readonly awsCertCount: number;
  };
  readonly openGraph: {
    readonly type: "profile";
    readonly locale: string;
    readonly imageUrl: string;
    readonly imageType: string;
    readonly imageWidth: string;
    readonly imageHeight: string;
    readonly imageAlt: string;
  };
  readonly twitter: {
    readonly card: "summary_large_image";
    readonly handle: string;
  };
  readonly themeColor: string;
  readonly footerLabel: string;
  readonly links: readonly ProfileLink[];
}

export const SITE_CONFIG: SiteConfig = {
  siteUrl: "https://murat.codes/",
  siteName: "murat/codes",
  title: "murat/codes",
  description:
    "Murat Terzioğlu — Cloud & Platform Engineer @ Sufle, 9x AWS Certified.",
  author: {
    fullName: "Murat Terzioğlu",
    firstName: "Murat",
    lastName: "Terzioğlu",
    username: "muraterzioglu",
    jobTitle: "Cloud & Platform Engineer",
    email: "hello@murat.codes",
    location: "Turkey",
    companyName: "Sufle",
    companyUrl: "https://sufle.io",
    credlyUrl: "https://www.credly.com/users/muraterzioglu",
    awsCertCount: 9,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    imageUrl: "https://murat.codes/banner.png",
    imageType: "image/png",
    imageWidth: "1200",
    imageHeight: "630",
    imageAlt:
      "murat/codes — Murat Terzioğlu, Cloud & Platform Engineer, 9x AWS Certified",
  },
  twitter: {
    card: "summary_large_image",
    handle: "@muraterzioglu",
  },
  themeColor: "#ff6a1a",
  footerLabel: "murat.codes",
  links: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/muraterzioglu",
      icon: "github",
      external: true,
      featured: true,
    },
    {
      id: "x",
      label: "X (Twitter)",
      href: "https://x.com/muraterzioglu",
      icon: "x",
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/muraterzioglu",
      icon: "linkedin",
      external: true,
    },
    {
      id: "credly",
      label: "Credly — AWS Badges",
      href: "https://www.credly.com/users/muraterzioglu",
      icon: "credly",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:hello@murat.codes",
      icon: "email",
      external: false,
      dividerBefore: true,
    },
  ],
} as const;

export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.author.fullName,
  alternateName: SITE_CONFIG.author.username,
  url: "https://murat.codes",
  image: SITE_CONFIG.openGraph.imageUrl,
  description: SITE_CONFIG.description,
  jobTitle: SITE_CONFIG.author.jobTitle,
  email: `mailto:${SITE_CONFIG.author.email}`,
  worksFor: {
    "@type": "Organization",
    name: SITE_CONFIG.author.companyName,
    url: SITE_CONFIG.author.companyUrl,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "TR",
    addressCountry: "TR",
  },
  knowsAbout: [
    "Amazon Web Services (AWS)",
    "Cloud Architecture",
    "Platform Engineering",
    "DevOps & DevSecOps",
    "Infrastructure as Code",
    "Cloudflare & Zero-Trust Networking",
    "TypeScript",
    "PostgreSQL",
    "Docker",
  ],
  sameAs: [
    "https://github.com/muraterzioglu",
    "https://x.com/muraterzioglu",
    "https://linkedin.com/in/muraterzioglu",
    "https://www.credly.com/users/muraterzioglu",
  ],
} as const;
