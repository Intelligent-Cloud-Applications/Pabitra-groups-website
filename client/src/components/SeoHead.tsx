import { useEffect } from "react";
import { useLocation } from "wouter";

interface RouteSeo {
  title: string;
  description: string;
  noindex?: boolean;
}

const SITE_URL = "https://pabitragroups.com";

const ROUTE_SEO: Record<string, RouteSeo> = {
  "/": {
    title: "Pabitra Groups | Pabitra Electrical Works Pvt. Ltd. — Power Infrastructure & Switchgear",
    description:
      "ISO 9001:2015 certified Pabitra Groups delivering turnkey EPC power infrastructure, 11kV/33kV substations, transformers, switchgear, PSC poles, and 24/7 maintenance across Odisha and India.",
  },
  "/pabitra-electrical-workshop": {
    title: "Pabitra Electrical Workshop (PEWPL) | Turnkey Power EPC Division — Pabitra Groups",
    description:
      "Pabitra Electrical Works Pvt. Ltd. provides turnkey EPC power infrastructure solutions from planning and design to substation installation, testing, and commissioning.",
  },
  "/sonali-industries": {
    title: "Sonali Industries | ISO 9001:2015 Certified PSC Poles Manufacturer — Pabitra Groups",
    description:
      "Sonali Industries manufactures high-strength ISO 9001:2015 certified Prestressed Cement Concrete (PSC) poles and customized power distribution products in Odisha.",
  },
  "/mitali-transformers": {
    title: "Mitali Transformers & Switchgear Pvt. Ltd. | Transformer Manufacturing — Pabitra Groups",
    description:
      "Established in 2010, Mitali Transformers & Switchgear Pvt. Ltd. manufactures distribution and power transformers and switchgear equipment for utility and industrial networks.",
  },
  "/gallery": {
    title: "Project Gallery | Pabitra Groups Electrical & Infrastructure Works",
    description:
      "Explore completed and ongoing substation, transformer, PSC pole manufacturing, and power infrastructure projects across Pabitra Groups divisions.",
  },
  "/careers": {
    title: "Careers | Join Pabitra Groups — Electrical Engineering & Operations Jobs in Odisha",
    description:
      "Explore electrical engineering, project management, and transformer manufacturing career opportunities with Pabitra Groups in Bhawanipatna and Bhubaneswar, Odisha.",
  },
  "/contact": {
    title: "Contact Us | Pabitra Groups — Bhawanipatna & Bhubaneswar Offices",
    description:
      "Contact Pabitra Groups Head Office in Bhawanipatna or Corporate Office in Bhubaneswar, Odisha. Call +91 78944 23488 / +91 90780 72700 or email hello@pabitraworkshop.com.",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function SeoHead() {
  const [location] = useLocation();

  useEffect(() => {
    const seo = ROUTE_SEO[location] ?? {
      title: "Page Not Found | Pabitra Groups",
      description: "The requested page could not be found on Pabitra Groups.",
      noindex: true,
    };

    const canonicalUrl = location === "/" ? `${SITE_URL}/` : `${SITE_URL}${location}`;

    document.title = seo.title;
    upsertMeta("name", "title", seo.title);
    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", seo.noindex ? "noindex, nofollow" : "index, follow");
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, [location]);

  return null;
}
