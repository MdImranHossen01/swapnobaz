export interface IServiceHero {
  badgeText: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface ICoreServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ICoreServicesSection {
  title: string;
  subtitle: string;
  items: ICoreServiceItem[];
}

export interface IServicePackage {
  id: string;
  name: string;
  badge: string;
  price: string;
  period: string;
  description: string;
  popular: boolean;
  features: string[];
  cta: string;
  ctaLink: string;
}

export interface IServicePackagesSection {
  badgeText: string;
  title: string;
  subtitle: string;
  items: IServicePackage[];
}

export interface IDomainExtensionItem {
  id: string;
  ext: string;
  price: string;
  cycle: string;
  tag: string;
  ctaText: string;
  ctaLink: string;
}

export interface IDomainsSection {
  badgeText: string;
  title: string;
  subtitle: string;
  items: IDomainExtensionItem[];
}

export interface IWhyNextjsItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface IServiceCtaSection {
  title: string;
  subtitle: string;
  primaryBtnText: string;
  primaryBtnLink: string;
  secondaryBtnText: string;
  secondaryBtnLink: string;
}

export interface IHostingCapacityMetric {
  id: string;
  value: string;
  label: string;
}

export interface IHostingSection {
  badgeText: string;
  title: string;
  subtitle: string;
  planName: string;
  price: string;
  cycle: string;
  usageCreditNote: string;
  capacityMetrics: IHostingCapacityMetric[];
  features: string[];
  ctaText: string;
  ctaLink: string;
}

export interface IServicePageData {
  hero: IServiceHero;
  coreServices: ICoreServicesSection;
  packagesSection: IServicePackagesSection;
  hostingSection: IHostingSection;
  domainsSection: IDomainsSection;
  whyNextjs: IWhyNextjsItem[];
  ctaSection: IServiceCtaSection;
}
