import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://www.sharpgbs.in";

const PAGES = {
  "/": {
    title: "Website Designer & Web Development in Ludhiana | Sharp GBS",
    description:
      "Looking for a website designer in Ludhiana? Sharp GBS offers website design, development consultations, WordPress support, SEO, and practical business help.",
  },
  "/about": {
    title: "About Sharp GBS | Web Development & Business Support in Ludhiana",
    description:
      "Learn about Sharp GBS, a Ludhiana team delivering web development, WordPress management, bookkeeping, data analysis and digital consulting.",
  },
  "/admin": {
    title: "Admin | Sharp GBS",
    description: "Sharp GBS admin panel.",
  },
  "/services/development": {
    title: "Website Designer & WordPress Services in Ludhiana | Sharp GBS",
    description:
      "Need a website designer in Ludhiana? Sharp GBS offers custom website design, development consultation, WordPress management, SEO, and ongoing website help.",
  },
  "/services/financialServices": {
    title: "Bookkeeping & Financial Services in Ludhiana | Sharp GBS",
    description:
      "Reliable bookkeeping, data analysis and financial support services for growing businesses from Sharp GBS.",
  },
  "/services/digital-presence": {
    title: "Digital Presence Services in Ludhiana | Sharp GBS",
    description:
      "Strengthen your online presence with website content, search visibility, business profile, and digital content support from Sharp GBS.",
  },
  "/services/ecommerce-management": {
    title: "E-commerce Management Services | Sharp GBS",
    description:
      "Keep your online store organized with product catalog, store content, and routine e-commerce management support from Sharp GBS.",
  },
  "/contact": {
    title: "Contact Sharp GBS | Web Development Company in Ludhiana",
    description:
      "Get in touch with Sharp GBS for web development, WordPress and business support. Call or WhatsApp +91 90977 78000.",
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
