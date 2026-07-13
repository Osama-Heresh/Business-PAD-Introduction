/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationSchema {
  nav: {
    home: string;
    features: string;
    templates: string;
    benefits: string;
    roiCalculator: string;
    pricing: string;
    testimonials: string;
    faq: string;
    contact: string;
    login: string;
    requestDemo: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    ctaStart: string;
    ctaDemo: string;
    ctaVideo: string;
    badge: string;
  };
  problems: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  comparison: {
    title: string;
    subtitle: string;
    withoutLabel: string;
    withLabel: string;
    items: {
      label: string;
      withoutVal: string;
      withVal: string;
      saving: string;
      iconName: string;
    }[];
  };
  features: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
      category: string;
    }[];
  };
  templates: {
    title: string;
    subtitle: string;
    badge: string;
    ctaButton: string;
    items: {
      name: string;
      desc: string;
      category: string;
    }[];
  };
  ai: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  stats: {
    title: string;
    subtitle: string;
    items: {
      value: string;
      label: string;
      desc: string;
    }[];
  };
  roi: {
    title: string;
    subtitle: string;
    numEmployees: string;
    avgSalary: string;
    hoursWasted: string;
    monthlyHoursSaved: string;
    monthlyMoneySaved: string;
    yearlyMoneySaved: string;
    estimatedROI: string;
    note: string;
    calculatorTitle: string;
    resultsTitle: string;
    ctaButton: string;
  };
  manpower: {
    title: string;
    subtitle: string;
    philosophyTitle: string;
    philosophyDesc: string;
    tiers: {
      name: string;
      size: string;
      saving: string;
      desc: string;
    }[];
  };
  benefits: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  industries: {
    title: string;
    subtitle: string;
    allLabel: string;
    items: {
      name: string;
      category: string;
      desc: string;
    }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: {
      name: string;
      role: string;
      quote: string;
      company: string;
      rating: number;
    }[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    contactUs: string;
    perUserMonth: string;
    popularBadge: string;
    tiers: {
      name: string;
      tagline: string;
      features: string[];
      cta: string;
    }[];
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    tagline: string;
    rights: string;
    columns: {
      title: string;
      links: { label: string; href: string }[];
    }[];
  };
}
