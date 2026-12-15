import { IServicePageData } from '@/types/service-page';

export const DEFAULT_SERVICE_PAGE_DATA: IServicePageData = {
  hero: {
    badgeText: 'Web Design, Next.js & Domain Services',
    titlePrefix: 'Modern ',
    titleHighlight: 'Next.js Websites',
    titleSuffix: ' & Domain Solutions for Your Business',
    subtitle:
      'Launch a blazing-fast, SEO-friendly website designed to convert visitors into customers — paired with reliable domain registration and cloud setup.',
    primaryBtnText: 'View Web Packages',
    primaryBtnLink: '#packages',
    secondaryBtnText: 'Domain Pricing',
    secondaryBtnLink: '#domains',
    metaTitle: 'Web Design, Next.js Development & Domain Services',
    metaDescription:
      'Professional Next.js website development packages, custom web design, and domain registration services.',
  },
  coreServices: {
    title: 'Our Core Services',
    subtitle: 'Everything you need to establish, design, and scale your online presence under one roof.',
    items: [
      {
        id: 'cs-1',
        icon: 'Code2',
        title: 'Next.js Web Development',
        description:
          'Ultra-fast, SEO-optimized web applications built with Next.js, React, and modern cloud architecture for instant page loads.',
      },
      {
        id: 'cs-2',
        icon: 'Palette',
        title: 'Custom Web Design & UI/UX',
        description:
          'Clean, mobile-first, conversion-focused interfaces crafted to elevate your brand identity across desktop and mobile.',
      },
      {
        id: 'cs-3',
        icon: 'Globe',
        title: 'Domain & DNS Management',
        description:
          'Hassle-free .com, .net, .shop, and .com.bd domain registration with free SSL, Cloudflare protection, and full ownership.',
      },
    ],
  },
  packagesSection: {
    badgeText: 'Next.js Development Packages',
    title: 'Choose the Right Website Package',
    subtitle:
      'Transparent one-time setup pricing. Every website is built from the ground up using Next.js for maximum speed and reliability.',
    items: [
      {
        id: 'pkg-1',
        name: 'Starter E-Commerce',
        badge: 'Single Tenant',
        price: '৳11,999',
        period: 'One-Time Setup',
        description:
          'Complete all-in-one Next.js 16 online store with POS, courier automation, and accounting.',
        popular: false,
        features: [
          '1 Year Free .com Domain & 1 Year Cloud Hosting',
          'Next.js 16 & React 19 Ultra-Fast Storefront',
          'One-Page Guest Checkout & Smart Cart Drawer',
          'bKash, Nagad, Rocket, Bangla QR & SSLCommerz',
          'Pathao, Steadfast & RedX Courier Auto-Sync',
          'Facebook Pixel + Server-Side CAPI & TikTok CAPI',
          'POS Counter Billing, 80mm Thermal Receipt & Barcodes',
          'Double-Entry Accounting & 8 Business Reports',
          'Web Push Notifications, PWA App & AI Chatbot',
          'Live Cloud Hosting Usage Monitor in Dashboard',
          'Unlimited Products, Orders & Fraud Success Rate (%)',
        ],
        cta: 'Get Starter Plan',
        ctaLink: '/contact',
      },
      {
        id: 'pkg-2',
        name: 'B2B & B2C Multi-Vendor',
        badge: 'Most Popular',
        price: '৳16,999',
        period: 'One-Time Setup',
        description:
          'Multi-tenant dropshipping & reseller ecosystem with up to 20 reseller storefronts.',
        popular: true,
        features: [
          'All Features Included in Starter E-Commerce',
          '1 Year Free .com Domain & 1 Year Cloud Hosting',
          'Up to 20 Reseller / Vendor Accounts Included',
          'Auto Branded Subdomain & Custom Domain Mapping',
          'Central Mother Catalog Sync & Custom Profit Markup',
          'Automatic Commission Split & Pending Wallet Ledger',
          'Reseller Payout & Withdrawal Approval Workflow',
          'Multi-Vendor Cart Isolation & Dedicated Dashboards',
          'Dynamic UI Builder (Navbar, Footer, Cards & 33+ Themes)',
          'B2B Quotations, Client Billing & Store Expiry Control',
        ],
        cta: 'Choose Multi-Vendor',
        ctaLink: '/contact',
      },
      {
        id: 'pkg-3',
        name: 'Enterprise Multi-Tenant',
        badge: 'Scale & Automation',
        price: '৳29,999',
        period: 'One-Time Setup',
        description:
          'High-scale B2B & B2C dropshipping platform with 100 reseller accounts and full automation.',
        popular: false,
        features: [
          'All Features Included in 2nd Package (B2B & B2C)',
          '1 Year Free .com Domain & 1 Year Cloud Hosting',
          'Up to 100 Reseller / Vendor Accounts Included',
          '10 Custom Branded Business Email Addresses',
          'Dedicated WhatsApp Order Manager Browser Extension',
          'Automated Order & Reseller Confirmation Emails',
          'Instant Telegram Bot Order & Registration Alerts',
          'Auto Pathao & RedX Store Creation for Resellers',
          'Reseller Dynamic System Fee & Subscription Controls',
          'Full Technical SEO (Schema, Sitemap, Canonical & OG)',
          'Priority Enterprise Support & Step-by-Step Training',
        ],
        cta: 'Request Enterprise',
        ctaLink: '/contact',
      },
    ],
  },
  hostingSection: {
    badgeText: 'Managed Cloud Hosting',
    title: 'Jia Pixel Managed Cloud Hosting',
    subtitle:
      'High-speed, auto-scaling serverless cloud hosting with Global Edge CDN — built for 99.99% uptime during peak campaigns.',
    planName: 'Managed Cloud Hosting (Annual Plan)',
    price: '৳6,500',
    cycle: '/ year',
    usageCreditNote:
      'Includes $4.00 USD/month cloud usage credit ($48/year). Traffic above $4/month is billed transparently at actual on-demand cloud rates with 0% markup. Note: Future renewal cost may vary depending on USD exchange rate fluctuations.',
    capacityMetrics: [
      { id: 'hm-1', value: '50K – 70K+', label: 'Monthly Unique Users' },
      { id: 'hm-2', value: '150K – 300K+', label: 'Monthly Page Views' },
      { id: 'hm-3', value: '3K – 7K+', label: 'Monthly Orders / API Hits' },
      { id: 'hm-4', value: '1,000+', label: 'Concurrent Online Users' },
    ],
    features: [
      'No Fixed RAM or Storage Limits — Use & Scale Freely as Needed',
      'Global Serverless Cloud + Edge CDN (85%–95% Cache Hit)',
      '99.99% Uptime & Zero-Downtime Auto-Scaling',
      'Automatic Free SSL, DDoS Protection & WAF Security',
      'Fully Managed Setup, Caching & Performance Monitoring',
    ],
    ctaText: 'Order Hosting Plan',
    ctaLink: '/contact',
  },
  domainsSection: {
    badgeText: 'Domain Registration',
    title: 'Register Your Brand Domain Today',
    subtitle:
      'Get instant domain registration with free DNS configuration, SSL encryption, and full ownership control.',
    items: [
      { id: 'dom-1', ext: '.com', price: '৳1,650', cycle: '/ year', tag: 'Most Popular', ctaText: 'Book Domain', ctaLink: '/contact' },
      { id: 'dom-2', ext: '.net', price: '৳1,850', cycle: '/ year', tag: 'Tech & Network', ctaText: 'Book Domain', ctaLink: '/contact' },
      { id: 'dom-3', ext: '.org', price: '৳1,750', cycle: '/ year', tag: 'Organizations', ctaText: 'Book Domain', ctaLink: '/contact' },
      { id: 'dom-4', ext: '.shop', price: '৳650', cycle: '/ year', tag: 'E-Commerce', ctaText: 'Book Domain', ctaLink: '/contact' },
      { id: 'dom-5', ext: '.com.bd', price: '৳2,200', cycle: '/ 2 years', tag: 'Bangladesh', ctaText: 'Book Domain', ctaLink: '/contact' },
      { id: 'dom-6', ext: '.xyz', price: '৳650', cycle: '/ year', tag: 'Startup', ctaText: 'Book Domain', ctaLink: '/contact' },
    ],
  },
  whyNextjs: [
    {
      id: 'why-1',
      icon: 'Zap',
      title: 'Blazing Fast Speed',
      desc: 'Static & edge-cached pages load in under a second for higher conversions.',
    },
    {
      id: 'why-2',
      icon: 'Layers',
      title: 'SEO Ready Structure',
      desc: 'Server-rendered metadata, clean URLs, and structured schema built in.',
    },
    {
      id: 'why-3',
      icon: 'ShieldCheck',
      title: 'Enterprise Security',
      desc: 'Protected with HTTPS/SSL, modern headers, and Cloudflare edge security.',
    },
    {
      id: 'why-4',
      icon: 'Headphones',
      title: 'Reliable Support',
      desc: 'Dedicated guidance for domain setup, deployment, and ongoing updates.',
    },
  ],
  ctaSection: {
    title: 'Ready to Launch Your Website or Book a Domain?',
    subtitle:
      'Reach out to our team to discuss your project requirements, select a package, or register your custom domain name.',
    primaryBtnText: 'Contact Us Now',
    primaryBtnLink: '/contact',
    secondaryBtnText: 'Explore Products',
    secondaryBtnLink: '/shop',
  },
};
