import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

export type BusinessProductItem = {
  id: string;
  name: string;
  tagline: string;
  productCategory: string;
  positioning: string;
  description: string;
  fullDescription: string;
  features: string[];
  featureCategories: { category: string; items: string[] }[];
  problems: { title: string; desc: string }[];
  workflowSteps: { step: string; title: string; desc: string }[];
  targetAudience: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
  image: string;
  demo_url: string;
  live_url: string;
  published: boolean;
  displayOrder: number;
  detailsRoute: string;
};

export type SiteSettings = {
  companyName: string;
  phone: string;
  email: string;
  address: string;
  whatsappNumber: string;
  availabilityBadge: string;
  isAcceptingProjects: boolean;
  slotsRemaining: number;
  responseTimeSLA: string;
  stats: {
    projectsDelivered: number;
    clientRating: number;
    avgResponseHours: number;
    countriesServed: number;
  };
  announcement: {
    enabled: boolean;
    text: string;
    linkText: string;
    linkUrl: string;
  };
  // Page Sections CMS
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    primaryBtnText: string;
    primaryBtnLink: string;
    secondaryBtnText: string;
    secondaryBtnLink: string;
    mockupUrl: string;
    mockupStatus: string;
    mockupLatency: string;
  };
  servicesSection: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  whyChooseUsSection: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    guarantee: string;
  };
  aboutPage: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    manifesto: string;
  };
  pricingSection: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  businessProducts: BusinessProductItem[];
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: "Arshio Digital Agency",
  phone: "+880 1700-000000",
  email: "hello@arshio.agency",
  address: "Dhaka & New York",
  whatsappNumber: "8801700000000",
  availabilityBadge: "Accepting New Projects & ERP Audits",
  isAcceptingProjects: true,
  slotsRemaining: 4,
  responseTimeSLA: "Prompt Business-Day Response",
  stats: {
    projectsDelivered: 50,
    clientRating: 4.9,
    avgResponseHours: 24,
    countriesServed: 12,
  },
  announcement: {
    enabled: false,
    text: "Special introductory rates for Q4 ERP & Full-Stack Projects",
    linkText: "Book Discovery Call",
    linkUrl: "/contact",
  },
  hero: {
    badge: "AI AUTOMATION & BUSINESS TECHNOLOGY",
    title: "AI Automation & Business Software",
    titleAccent: "That Helps Your Business Grow.",
    subtitle:
      "We help growing businesses automate customer conversations, capture more leads, and streamline daily operations with practical AI solutions and powerful business software.",
    primaryBtnText: "Explore AI Solutions",
    primaryBtnLink: "#ai-automation",
    secondaryBtnText: "Explore Business Software",
    secondaryBtnLink: "#business-software",
    mockupUrl: "app.arshio.dev/operations-dashboard",
    mockupStatus: "Live Engine: 99.98%",
    mockupLatency: "0.58s Global Average",
  },
  servicesSection: {
    badge: "DIGITAL GROWTH SERVICES",
    title: "Grow Smarter with",
    titleAccent: "Data-Driven Digital Growth.",
    subtitle:
      "Supporting growth capabilities—Search Engine Optimization, Paid Advertising, Lead Generation, and Digital Marketing Strategy—built to feed your AI and software systems.",
  },
  whyChooseUsSection: {
    badge: "HOW WE WORK",
    title: "Direct Collaboration.",
    titleAccent: "Practical Delivery.",
    subtitle:
      "You work directly with the team planning and building your AI workflows or business software—with clear scope, realistic expectations, and human oversight where it matters.",
    guarantee: "Written project scope, agreed milestones, and IP ownership terms defined in your agreement.",
  },
  aboutPage: {
    badge: "WHO WE ARE",
    title: "Crafting High-Performance Products",
    titleAccent: "With Zero Bloat.",
    subtitle: "We partner with ambitious startups and established enterprises to engineer high-velocity digital solutions.",
    manifesto: "We believe true software craft requires direct collaboration between senior builders and founders. No unnecessary layers, no inflated retainers.",
  },
  pricingSection: {
    badge: "TRANSPARENT VALUE",
    title: "Simple, Predictable Engagement Models",
    titleAccent: "With Zero Hidden Fees.",
    subtitle: "Tailored proposals with clear project scope and agreed IP ownership terms.",
  },
  businessProducts: [
    {
      id: "ecommerce-pos",
      name: "E-commerce + POS",
      tagline: "Retail & Online Commerce",
      productCategory: "Retail & Point of Sale",
      positioning: "Manage Your Sales, Products & Business Operations in One System.",
      description: "Manage online selling and point-of-sale operations.",
      fullDescription:
        "Built for retail shops, online sellers, and growing SMBs that want to organize product records, inventory tracking, point-of-sale billing, orders, customer records, and sales reporting in one structured platform.",
      features: [
        "Product & inventory management",
        "Point-of-sale billing & sales management",
        "Order & customer records",
      ],
      featureCategories: [
        {
          category: "Catalog & Inventory",
          items: ["Product catalog records", "Stock & inventory tracking", "Category & variant organization"],
        },
        {
          category: "Sales & POS Operations",
          items: ["Point-of-sale billing workflow", "Order management records", "Sales summary reporting"],
        },
        {
          category: "Customer Records",
          items: ["Customer profile records", "Order history lookup", "Operational reporting views"],
        },
      ],
      problems: [
        {
          title: "Disconnected Product & Stock Records",
          desc: "Tracking items across spreadsheets and manual notebooks leads to mismatched counts and slow updates.",
        },
        {
          title: "Slow Checkout & Order Tracking",
          desc: "Handling counter sales and online orders without a unified record creates extra manual reconciliation work.",
        },
        {
          title: "Limited Daily Sales Visibility",
          desc: "Without structured sales and customer records, reviewing daily performance requires manual tallying.",
        },
      ],
      workflowSteps: [
        { step: "01", title: "Organize Product Records", desc: "Add products, pricing, and stock quantities into the catalog." },
        { step: "02", title: "Record Sales & Orders", desc: "Process counter POS sales or log incoming customer orders." },
        { step: "03", title: "Update Inventory & Customer History", desc: "Keep stock counts and customer purchase records aligned." },
        { step: "04", title: "Review Operational Reports", desc: "Check daily sales and inventory summaries in one place." },
      ],
      targetAudience: [
        "Retail shops and showrooms",
        "Small and medium retail businesses",
        "Online sellers managing direct orders",
        "Businesses handling both physical and online sales",
      ],
      benefits: [
        "Clearer visibility into product stock and daily sales records",
        "Reduced manual tallying across counter and order logs",
        "Organized customer and order history for faster lookup",
        "Structured operational reporting for day-to-day decisions",
      ],
      faqs: [
        {
          q: "Is E-commerce + POS connected to the Arshio agency website backend?",
          a: "No. E-commerce + POS is an independent software project with its own separate environment. This website provides product information and links to an external demo or live URL when configured.",
        },
        {
          q: "Does it include payment gateway or accounting software integrations out of the box?",
          a: "External payment gateway, accounting, or hardware integrations depend on your specific deployment scope. Contact our team via /contact to discuss your exact requirements.",
        },
        {
          q: "Can we see a live demo before requesting a proposal?",
          a: "When an external demo URL is configured, a View Demo button appears on this page. Otherwise, use Request a Product Demo to schedule a walkthrough via /contact.",
        },
        {
          q: "How is pricing determined for our business?",
          a: "We prepare custom proposals based on your store setup and operational requirements. Use Request a Custom Quote to share your needs.",
        },
      ],
      image: "",
      demo_url: "",
      live_url: "",
      published: true,
      displayOrder: 1,
      detailsRoute: "/products/ecommerce-pos",
    },
    {
      id: "parlour-management",
      name: "Parlour / Salon Management",
      tagline: "Salons, Spas & Beauty",
      productCategory: "Service & Appointment Software",
      positioning: "Manage Your Parlour Operations, Appointments & Customers More Efficiently.",
      description: "Manage appointments, customers, and salon operations.",
      fullDescription:
        "Designed for beauty parlours, salons, spas, and appointment-based service businesses to organize customer records, appointment schedules, service menus, staff records, billing, and daily business reporting.",
      features: [
        "Customer & appointment management",
        "Service & staff management",
        "Billing & business reporting",
      ],
      featureCategories: [
        {
          category: "Appointments & Customers",
          items: ["Appointment scheduling records", "Customer profile management", "Visit & service history"],
        },
        {
          category: "Services & Staff",
          items: ["Service catalog & pricing list", "Staff assignment records", "Daily schedule overview"],
        },
        {
          category: "Billing & Reporting",
          items: ["Service billing & receipts", "Daily revenue summaries", "Operational reporting"],
        },
      ],
      problems: [
        {
          title: "Manual Appointment Notebooks",
          desc: "Paper registers and scattered chat messages make it easy to double-book slots or lose customer notes.",
        },
        {
          title: "Disorganized Service & Staff Tracking",
          desc: "Tracking which staff member handled which service becomes time-consuming during busy hours.",
        },
        {
          title: "Slow End-of-Day Billing Review",
          desc: "Reconciling manual receipts at closing takes extra staff time every evening.",
        },
      ],
      workflowSteps: [
        { step: "01", title: "Set Up Services & Staff", desc: "Enter your service menu, durations, and team member records." },
        { step: "02", title: "Log Customer Appointments", desc: "Record bookings and assign available staff members." },
        { step: "03", title: "Complete Service Billing", desc: "Generate itemized bills for completed services." },
        { step: "04", title: "Review Daily Operations", desc: "Check appointment logs and billing summaries." },
      ],
      targetAudience: [
        "Beauty parlours and makeup studios",
        "Hair and grooming salons",
        "Spas and wellness centers",
        "Appointment-based personal care businesses",
      ],
      benefits: [
        "Cleaner appointment tracking with fewer scheduling mix-ups",
        "Organized customer records for more consistent service",
        "Faster billing and clearer end-of-day operational summaries",
        "Better visibility into staff schedules and popular services",
      ],
      faqs: [
        {
          q: "Is Parlour / Salon Management integrated into the Arshio agency website?",
          a: "No. It is maintained as a separate, independent software product. This page provides an overview and links externally if a demo or live URL is configured.",
        },
        {
          q: "Does it include automated WhatsApp reminders or online self-booking by default?",
          a: "Automated messaging reminders, online booking portals, or payment integrations are not assumed by default and depend on your project scope. Reach out via /contact to confirm what is needed for your salon.",
        },
        {
          q: "How can we request a walkthrough?",
          a: "If no live demo URL is listed yet, click Request a Product Demo or Request a Custom Quote to contact our team via /contact.",
        },
        {
          q: "Can it be tailored to single-branch or growing parlour teams?",
          a: "Share your branch count, staff size, and workflow needs on /contact so we can recommend the right setup.",
        },
      ],
      image: "",
      demo_url: "",
      live_url: "",
      published: true,
      displayOrder: 2,
      detailsRoute: "/products/parlour-management",
    },
    {
      id: "real-estate-erp",
      name: "Real Estate ERP",
      tagline: "Property & Developers",
      productCategory: "Real Estate Operations",
      positioning: "Bring Your Real Estate Operations & Business Records Into Better Control.",
      description: "Organize real estate business operations and management.",
      fullDescription:
        "Purpose-built for real estate developers, property management teams, and real estate sales teams to centralize project records, customer and lead records, bookings, sales tracking, payment records, and operational reporting.",
      features: [
        "Property & project records",
        "Customer, lead & booking records",
        "Sales, payment & operational reporting",
      ],
      featureCategories: [
        {
          category: "Projects & Inventory",
          items: ["Property & project records", "Unit availability tracking", "Project status overview"],
        },
        {
          category: "Leads, Bookings & Sales",
          items: ["Customer & lead records", "Booking records management", "Sales tracking logs"],
        },
        {
          category: "Payments & Reporting",
          items: ["Payment schedule records", "Installment log tracking", "Operational reporting"],
        },
      ],
      problems: [
        {
          title: "Fragmented Project & Unit Spreadsheets",
          desc: "Managing available units, bookings, and buyer records across separate files causes version confusion.",
        },
        {
          title: "Unclear Booking & Payment Tracking",
          desc: "Tracking installment schedules and payment records manually makes status checks slow for sales and finance teams.",
        },
        {
          title: "Scattered Lead & Client History",
          desc: "Sales teams lose time searching for past prospect interactions and booking details.",
        },
      ],
      workflowSteps: [
        { step: "01", title: "Register Projects & Units", desc: "Set up property projects and individual unit records." },
        { step: "02", title: "Track Leads & Bookings", desc: "Record prospect inquiries and unit booking details." },
        { step: "03", title: "Log Payment Schedules", desc: "Maintain structured payment and installment records." },
        { step: "04", title: "Monitor Operational Reports", desc: "Review sales progress and unit status summaries." },
      ],
      targetAudience: [
        "Real estate developers",
        "Property management businesses",
        "Real estate sales and brokerage teams",
        "Commercial and residential project operators",
      ],
      benefits: [
        "Centralized project, unit, and booking records in one system",
        "Clearer tracking of customer inquiries and sales stages",
        "Structured payment logs for easier internal follow-up",
        "Better operational visibility for management teams",
      ],
      faqs: [
        {
          q: "Is Real Estate ERP connected to the Arshio agency website database?",
          a: "No. Real Estate ERP is an independent software project with its own separate backend. This website only presents product details and external links.",
        },
        {
          q: "Does it include automated payment collection or legal document generation?",
          a: "Automated payment gateways, accounting compliance tools, and external client portals are not claimed as built-in defaults. Contact us via /contact to discuss your exact requirements.",
        },
        {
          q: "How can we view a demo of Real Estate ERP?",
          a: "When an external demo URL is configured in our CMS, a View Demo button is displayed. Otherwise, use Request a Product Demo to connect with our team via /contact.",
        },
        {
          q: "Can we request a custom proposal for our property portfolio?",
          a: "Yes. Share your project count and team workflow on /contact and we will prepare a tailored proposal.",
        },
      ],
      image: "",
      demo_url: "",
      live_url: "",
      published: true,
      displayOrder: 3,
      detailsRoute: "/products/real-estate-erp",
    },
    {
      id: "manufacturing-erp",
      name: "Manufacturing ERP",
      tagline: "Production & Operations",
      productCategory: "Manufacturing Operations",
      positioning: "Organize Manufacturing Operations, Inventory & Production Workflows.",
      description: "Support manufacturing workflows and operational management.",
      fullDescription:
        "Designed for small and medium manufacturers, production businesses, and factory operations teams to keep product records, raw material records, inventory, production tracking, orders, and operational reporting organized.",
      features: [
        "Product, raw material & inventory records",
        "Production tracking & orders",
        "Operational reporting",
      ],
      featureCategories: [
        {
          category: "Materials & Inventory",
          items: ["Product records management", "Raw material records", "Inventory stock tracking"],
        },
        {
          category: "Production & Orders",
          items: ["Production batch tracking", "Order records management", "Workflow status visibility"],
        },
        {
          category: "Operational Reporting",
          items: ["Inventory & usage summaries", "Production output logs", "Management reporting views"],
        },
      ],
      problems: [
        {
          title: "Manual Raw Material & Stock Logs",
          desc: "Paper logs and disconnected spreadsheets make it difficult to see current raw material and finished-goods levels.",
        },
        {
          title: "Limited Production Progress Visibility",
          desc: "Tracking active orders and production stages manually slows down coordination across operations teams.",
        },
        {
          title: "Time-Consuming Operational Reporting",
          desc: "Compiling daily production and inventory summaries by hand delays management reviews.",
        },
      ],
      workflowSteps: [
        { step: "01", title: "Maintain Product & Material Records", desc: "Log raw materials, finished products, and stock levels." },
        { step: "02", title: "Record Production & Orders", desc: "Track production batches alongside incoming orders." },
        { step: "03", title: "Update Inventory Balances", desc: "Keep material usage and finished inventory records current." },
        { step: "04", title: "Review Operational Reports", desc: "Check production and stock summaries for planning." },
      ],
      targetAudience: [
        "Small and medium manufacturers",
        "Production and assembly businesses",
        "Factory operations and inventory teams",
        "Growing industrial units moving off spreadsheets",
      ],
      benefits: [
        "Organized product, raw material, and inventory records",
        "Clearer day-to-day tracking of production and orders",
        "Less manual paperwork across factory operations",
        "Structured operational reporting for management",
      ],
      faqs: [
        {
          q: "Is Manufacturing ERP connected to the Arshio agency website?",
          a: "No. Manufacturing ERP is a separate, independent software product. The Arshio website only displays product information and links externally when demo or live URLs are configured.",
        },
        {
          q: "Does it include machine hardware integration or external accounting sync?",
          a: "Machine integrations, automated scheduling, quality control modules, or external accounting sync are not claimed as out-of-the-box features. Contact us via /contact to discuss custom requirements.",
        },
        {
          q: "How can we see the system in action?",
          a: "If a demo URL is configured, View Demo will appear on this page. Otherwise, click Request a Product Demo to arrange a walkthrough via /contact.",
        },
        {
          q: "How do we get a tailored quote?",
          a: "Use Request a Custom Quote to share your production workflow and team size on /contact.",
        },
      ],
      image: "",
      demo_url: "",
      live_url: "",
      published: true,
      displayOrder: 4,
      detailsRoute: "/products/manufacturing-erp",
    },
  ],
};

const STORAGE_KEY = "arshio_site_cms_settings_v4";

// In-memory cache + listeners for multi-component reactivity
let currentSettings: SiteSettings = { ...DEFAULT_SITE_SETTINGS };
const listeners = new Set<(s: SiteSettings) => void>();

function mergeBusinessProducts(saved: unknown): BusinessProductItem[] {
  if (!Array.isArray(saved)) return DEFAULT_SITE_SETTINGS.businessProducts;
  return DEFAULT_SITE_SETTINGS.businessProducts.map((def) => {
    const match = saved.find((item) => item && typeof item === "object" && (item as { id?: string }).id === def.id);
    if (!match || typeof match !== "object") return def;
    const m = match as Partial<BusinessProductItem>;
    return {
      ...def,
      ...m,
      features: Array.isArray(m.features) && m.features.length > 0 ? m.features : def.features,
      featureCategories:
        Array.isArray(m.featureCategories) && m.featureCategories.length > 0
          ? m.featureCategories
          : def.featureCategories,
      problems: Array.isArray(m.problems) && m.problems.length > 0 ? m.problems : def.problems,
      workflowSteps:
        Array.isArray(m.workflowSteps) && m.workflowSteps.length > 0 ? m.workflowSteps : def.workflowSteps,
      targetAudience:
        Array.isArray(m.targetAudience) && m.targetAudience.length > 0 ? m.targetAudience : def.targetAudience,
      benefits: Array.isArray(m.benefits) && m.benefits.length > 0 ? m.benefits : def.benefits,
      faqs: Array.isArray(m.faqs) && m.faqs.length > 0 ? m.faqs : def.faqs,
      published: typeof m.published === "boolean" ? m.published : def.published,
      displayOrder: typeof m.displayOrder === "number" ? m.displayOrder : def.displayOrder,
    };
  });
}

function mergeSiteSettings(parsed?: Partial<SiteSettings> | null): SiteSettings {
  if (!parsed || typeof parsed !== "object") {
    return {
      ...DEFAULT_SITE_SETTINGS,
      businessProducts: mergeBusinessProducts(undefined),
    };
  }
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...parsed,
    hero: { ...DEFAULT_SITE_SETTINGS.hero, ...(parsed.hero || {}) },
    servicesSection: { ...DEFAULT_SITE_SETTINGS.servicesSection, ...(parsed.servicesSection || {}) },
    whyChooseUsSection: { ...DEFAULT_SITE_SETTINGS.whyChooseUsSection, ...(parsed.whyChooseUsSection || {}) },
    aboutPage: { ...DEFAULT_SITE_SETTINGS.aboutPage, ...(parsed.aboutPage || {}) },
    pricingSection: { ...DEFAULT_SITE_SETTINGS.pricingSection, ...(parsed.pricingSection || {}) },
    stats: { ...DEFAULT_SITE_SETTINGS.stats, ...(parsed.stats || {}) },
    businessProducts: mergeBusinessProducts(parsed.businessProducts),
  };
}

function initSettings() {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      currentSettings = mergeSiteSettings(parsed);
    }
  } catch (e) {
    console.error("Failed to load settings from storage:", e);
  }
}

// Initial load
initSettings();

const SETTINGS_CACHE_TTL_MS = 30_000;
let remoteSettingsFetchedAt = 0;
let remoteSettingsInFlight: Promise<SiteSettings> | null = null;

function notifySettingsListeners(next: SiteSettings) {
  currentSettings = next;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentSettings));
      window.dispatchEvent(new CustomEvent("arshio_settings_updated", { detail: currentSettings }));
    } catch (e) {
      console.error("Failed to cache site settings:", e);
    }
  }
  listeners.forEach((fn) => fn(currentSettings));
}

export function invalidateSiteSettingsCache(): void {
  remoteSettingsFetchedAt = 0;
  remoteSettingsInFlight = null;
}

export async function fetchRemoteSiteSettings(forceRefresh = false): Promise<SiteSettings> {
  if (
    !forceRefresh &&
    remoteSettingsFetchedAt > 0 &&
    Date.now() - remoteSettingsFetchedAt < SETTINGS_CACHE_TTL_MS
  ) {
    return currentSettings;
  }
  if (!forceRefresh && remoteSettingsInFlight) {
    return remoteSettingsInFlight;
  }

  remoteSettingsInFlight = (async () => {
    try {
      const { data, error } = await supabase
        .from("cms_site_settings")
        .select("settings")
        .eq("settings_key", "default")
        .maybeSingle();

      if (error) {
        throw new Error(error.message || "Unable to load site settings from Supabase.");
      }

      if (data?.settings && typeof data.settings === "object" && !Array.isArray(data.settings)) {
        const merged = mergeSiteSettings(data.settings as Partial<SiteSettings>);
        remoteSettingsFetchedAt = Date.now();
        notifySettingsListeners(merged);
      } else {
        remoteSettingsFetchedAt = Date.now();
      }
      return currentSettings;
    } finally {
      remoteSettingsInFlight = null;
    }
  })();

  return remoteSettingsInFlight;
}

export async function saveSiteSettingsToSupabase(
  newSettings: Partial<SiteSettings>
): Promise<SiteSettings> {
  const mergedInput = mergeSiteSettings({
    ...currentSettings,
    ...newSettings,
    hero: { ...currentSettings.hero, ...(newSettings.hero || {}) },
    servicesSection: { ...currentSettings.servicesSection, ...(newSettings.servicesSection || {}) },
    whyChooseUsSection: { ...currentSettings.whyChooseUsSection, ...(newSettings.whyChooseUsSection || {}) },
    aboutPage: { ...currentSettings.aboutPage, ...(newSettings.aboutPage || {}) },
    pricingSection: { ...currentSettings.pricingSection, ...(newSettings.pricingSection || {}) },
    stats: { ...currentSettings.stats, ...(newSettings.stats || {}) },
  });

  const { data, error } = await supabase
    .from("cms_site_settings")
    .upsert(
      {
        settings_key: "default",
        settings: mergedInput as unknown as Json,
      },
      { onConflict: "settings_key" }
    )
    .select("settings")
    .single();

  if (error) {
    throw new Error(error.message || "Failed to save settings to Supabase.");
  }

  const saved = mergeSiteSettings(
    (data?.settings && typeof data.settings === "object" && !Array.isArray(data.settings)
      ? (data.settings as Partial<SiteSettings>)
      : mergedInput)
  );
  remoteSettingsFetchedAt = Date.now();
  notifySettingsListeners(saved);
  return saved;
}

export function getSiteSettings(): SiteSettings {
  return currentSettings;
}

export function saveSiteSettings(newSettings: Partial<SiteSettings>): SiteSettings {
  const next = mergeSiteSettings({
    ...currentSettings,
    ...newSettings,
    hero: { ...currentSettings.hero, ...(newSettings.hero || {}) },
    servicesSection: { ...currentSettings.servicesSection, ...(newSettings.servicesSection || {}) },
    whyChooseUsSection: { ...currentSettings.whyChooseUsSection, ...(newSettings.whyChooseUsSection || {}) },
    aboutPage: { ...currentSettings.aboutPage, ...(newSettings.aboutPage || {}) },
    pricingSection: { ...currentSettings.pricingSection, ...(newSettings.pricingSection || {}) },
    stats: { ...currentSettings.stats, ...(newSettings.stats || {}) },
  });
  notifySettingsListeners(next);
  return next;
}

export function useSiteSettings(): [SiteSettings, (newSettings: Partial<SiteSettings>) => void] {
  const [settings, setSettings] = useState<SiteSettings>(currentSettings);

  useEffect(() => {
    initSettings();
    setSettings(currentSettings);
    void fetchRemoteSiteSettings().catch((err) => {
      console.error("Failed to fetch remote site settings:", err);
    });

    const handler = (s: SiteSettings) => setSettings(s);
    listeners.add(handler);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          currentSettings = { ...DEFAULT_SITE_SETTINGS, ...parsed };
          setSettings(currentSettings);
        } catch {}
      }
    };

    const onCustom = (e: Event) => {
      const customEvent = e as CustomEvent<SiteSettings>;
      if (customEvent.detail) {
        setSettings(customEvent.detail);
      }
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener("arshio_settings_updated", onCustom);

    return () => {
      listeners.delete(handler);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("arshio_settings_updated", onCustom);
    };
  }, []);

  return [settings, saveSiteSettings];
}
