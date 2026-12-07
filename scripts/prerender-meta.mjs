import fs from "fs";
import path from "path";

const DIST_DIR = path.resolve("dist/client");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error("Missing dist/client/index.html. Run vite build first.");
  process.exit(1);
}

const templateHtml = fs.readFileSync(TEMPLATE_PATH, "utf8");

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const ROUTES = [
  {
    route: "/ai-automation",
    title: "AI Automation Services for Growing Businesses | Arshio",
    description:
      "Practical AI automation services by Arshio: WhatsApp & Messenger AI Assistants, AI Lead & Appointment Assistants, and Workflow Automation.",
  },
  {
    route: "/ai-whatsapp-assistant",
    title: "WhatsApp & Messenger AI Assistant | Arshio",
    description:
      "Flagship AI assistant from Arshio for automated customer replies, product and service information, lead capture, and human handoff.",
  },
  {
    route: "/ai-lead-automation",
    title: "AI Lead & Appointment Assistant | Arshio",
    description:
      "Qualify incoming inquiries, capture customer intent, and manage appointment requests with Arshio's AI Lead & Appointment Assistant.",
  },
  {
    route: "/workflow-automation",
    title: "Workflow Automation Services | Arshio",
    description:
      "Streamline daily business processes, inquiry routing, and repetitive operational tasks with practical workflow automation by Arshio.",
  },
  {
    route: "/products/ecommerce-pos",
    title: "E-commerce + POS | Arshio",
    description:
      "Unified online store, inventory, and point-of-sale software built by Arshio for growing retail and commerce businesses.",
  },
  {
    route: "/products/parlour-management",
    title: "Parlour / Salon Management | Arshio",
    description:
      "Dedicated appointment scheduling, billing, and customer management software built by Arshio for salons, parlours, and clinics.",
  },
  {
    route: "/products/real-estate-erp",
    title: "Real Estate ERP | Arshio",
    description:
      "Project inventory, buyer installment tracking, and property sales management software built by Arshio for real estate developers.",
  },
  {
    route: "/products/manufacturing-erp",
    title: "Manufacturing ERP | Arshio",
    description:
      "Raw material, production stage, and inventory operations software built by Arshio for manufacturing and distribution teams.",
  },
  {
    route: "/services",
    title: "Services — AI Automation, Business Software & Web Development | Arshio",
    description:
      "Explore Arshio's core service offerings: AI Automation, Custom Business Software & ERP/CRM, Workflow Automation, Web Development, and Digital Growth.",
  },
  {
    route: "/portfolio",
    title: "Portfolio & Sample Architectures — Custom ERP & Web Platforms | Arshio",
    description:
      "Explore Arshio's sample builds and architectures in Custom ERP Software, Web Development, Video Reels, and Digital Growth.",
  },
  {
    route: "/process",
    title: "Our Delivery Process — Structured & Milestone-Driven | Arshio",
    description:
      "Explore Arshio's 4-step delivery workflow: Discovery, Solution Planning & Scope, Build & Configuration, and Launch & Support.",
  },
  {
    route: "/about",
    title: "About Arshio | AI Automation & Business Software",
    description:
      "Learn about Arshio. We help growing businesses automate customer communication, streamline workflows, and deploy dedicated business software.",
  },
  {
    route: "/contact",
    title: "Contact Us — Request a Consultation | Arshio",
    description:
      "Get in touch with Arshio for AI Automation, Custom Business Software, Workflow Automation, Web Development, and Digital Growth.",
  },
  {
    route: "/careers",
    title: "Careers & Open Positions — Join Arshio",
    description:
      "Explore software engineering, AI automation, motion graphics, and digital growth careers at Arshio.",
  },
  {
    route: "/privacy",
    title: "Privacy Policy | Arshio",
    description:
      "How Arshio collects, uses, and protects inquiry and client communication data.",
  },
  {
    route: "/terms",
    title: "Terms of Service | Arshio",
    description:
      "General terms governing website use, project proposals, and independent software engagements with Arshio.",
  },
];

for (const item of ROUTES) {
  const canonical = `https://arshio.com${item.route}`;
  const safeTitle = escapeHtml(item.title);
  const safeDesc = escapeHtml(item.description);

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const pageJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: canonical,
    name: item.title,
    description: item.description,
    isPartOf: { "@id": "https://arshio.com/#website" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://arshio.com/" },
        { "@type": "ListItem", position: 2, name: item.title.replace(/\s*\|\s*Arshio$/, ""), item: canonical },
      ],
    },
  });

  html = html.replace(
    /<\/head>/i,
    `  <script type="application/ld+json">${pageJsonLd}</script>\n  </head>`
  );

  const targetDir = path.join(DIST_DIR, item.route.replace(/^\//, ""));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, "index.html"), html, "utf8");
}

console.log(`Prerendered SEO metadata HTML for ${ROUTES.length} routes.`);
