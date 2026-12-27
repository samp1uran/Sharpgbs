import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://www.sharpgbs.in";

const PAGES = {
  "/": {
    title: "Website & Business Services in Gonda, Uttar Pradesh | Sharp GBS",
    description:
      "Need a website in Gonda, Uttar Pradesh? Sharp GBS offers website design, development, SEO, WordPress support, financial services, and e-commerce management.",
  },
  "/about": {
    title: "About Sharp GBS | Website & Business Support in Gonda, UP",
    description:
      "Learn about Sharp GBS, serving Gonda and Uttar Pradesh with website development, WordPress management, SEO, bookkeeping, and digital support.",
  },
  "/admin": {
    title: "Admin | Sharp GBS",
    description: "Sharp GBS admin panel.",
  },
  "/services/development": {
    title: "Website Designer in Gonda, Uttar Pradesh | Sharp GBS",
    description:
      "Need a website designer in Gonda or Uttar Pradesh? Sharp GBS offers custom website design, development, WordPress management, SEO, and ongoing website support.",
  },
  "/services/financialServices": {
    title: "Bookkeeping & Financial Services in Gonda, UP | Sharp GBS",
    description:
      "Reliable bookkeeping, data analysis and financial support services for growing businesses from Sharp GBS.",
  },
  "/services/digital-presence": {
    title: "Digital Presence Services in Ludhiana | Sharp GBS",
    description:
      "Strengthen your business presence in Gonda and Uttar Pradesh with website content, search visibility, business profile, and digital content support.",
  },
  "/services/ecommerce-management": {
    title: "E-commerce Management Services | Sharp GBS",
    description:
      "Keep your online store organized with product catalog, store content, and routine e-commerce management support from Sharp GBS.",
  },
  "/services/custom-erp-apps": {
    title: "Custom ERP & App Development in Gonda, UP | Sharp GBS",
    description:
      "Build custom ERP software, business dashboards, workflow automation, and mobile or web apps with Sharp GBS in Gonda, Uttar Pradesh.",
  },
  "/contact": {
    title: "Contact Sharp GBS | Website Company in Gonda, Uttar Pradesh",
    description:
      "Contact Sharp GBS in Parsia Agyaram, Gonda for website design, development, SEO, and business support. Call or WhatsApp +91 90977 78000.",
  },
  "/legal": {
    title: "Privacy Policy & Terms of Service | Sharp GBS",
    description:
      "Review the Sharp GBS privacy policy and terms of service.",
  },
};

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export default function RouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    const page = PAGES[path] || PAGES["/"];
    const url = `${SITE}${path === "/" ? "/" : path}`;

    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", page.title);
    setMeta('meta[property="og:description"]', "content", page.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", page.title);
    setMeta('meta[name="twitter:description"]', "content", page.description);
  }, [pathname]);

  return null;
}
