// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.southlandhca.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.southlandhca.com/","title_tag":"Healthcare Consulting Jacksonville | Southland Healthcare Advisors","meta_description":"Healthcare consulting in Jacksonville specializing in performance improvement, sales management, managed care contracting, RPM, and patient engagement strategies."},{"page_url":"https://www.southlandhca.com/what-we-do","title_tag":"Performance Improvement Healthcare | Southland Healthcare Advisors","meta_description":"Healthcare performance improvement, sales management, RPM programs, managed care contracting, BPO, and workflow optimization to boost revenue and efficiency."},{"page_url":"https://www.southlandhca.com/who-we-serve","title_tag":"Patient Engagement Strategies | Southland Healthcare Advisors","meta_description":"We help DME, pharmacies, RPM providers and more improve patient engagement, call center performance, workflows, and managed care contracting to drive growth."},{"page_url":"https://www.southlandhca.com/our-principles","title_tag":"Operational Workflow Optimization | Southland Healthcare Advisors","meta_description":"Consulting grounded in integrity and measurable results, integrating compliance, operations, and revenue with operational workflow optimization in healthcare."},{"page_url":"https://www.southlandhca.com/our-founders","title_tag":"Mergers and Acquisitions Healthcare | Southland Healthcare Advisors","meta_description":"Healthcare consulting leadership with expertise in M&A, managed care contracting, RPM, workflow optimization, and performance improvement for healthcare organizations."},{"page_url":"https://www.southlandhca.com/contact-us","title_tag":"Healthcare Consulting Jacksonville | Contact Southland HCA","meta_description":"Contact Southland Healthcare Advisors in Jacksonville for healthcare consulting, performance improvement, sales management, and operational workflow optimization."},{"page_url":"https://www.southlandhca.com/payment-methods","title_tag":"Healthcare Business Process Outsourcing | Southland HCA","meta_description":"Learn accepted payment methods for Southland Healthcare Advisors, your partner for healthcare business process outsourcing and operational efficiency."},{"page_url":"https://www.southlandhca.com/blog","title_tag":"Performance Improvement Healthcare Insights | Southland HCA","meta_description":"Healthcare consulting blog covering performance improvement, revenue growth, operational workflow optimization, and patient engagement strategies for providers."}],"keywords":["Healthcare Consulting Jacksonville","Performance Improvement Healthcare","Sales Management Healthcare","Managed Care Contracting Jacksonville","Patient Engagement Strategies","Healthcare Business Process Outsourcing","Remote Physiological Monitoring Healthcare","Operational Workflow Optimization","Mergers and Acquisitions Healthcare","Employee Performance Improvement Jacksonville"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.southlandhca.com/#organization",
  "name": "Southland Healthcare Advisors",
  "url": "https://www.southlandhca.com/",
  "logo": "https://static.wixstatic.com/media/4ee68d_0639ef5f67064b4e93a664159b390651%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/4ee68d_0639ef5f67064b4e93a664159b390651%7Emv2.png",
  "image": [
    "https://static.wixstatic.com/media/4ee68d_a6ffe62eb8764df9bce2266076b9b817~mv2.png/v1/fill/w_258,h_88,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/4ee68d_a6ffe62eb8764df9bce2266076b9b817~mv2.png",
    "https://static.wixstatic.com/media/4ee68d_a6ffe62eb8764df9bce2266076b9b817~mv2.png/v1/fill/w_253,h_86,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Group%20945%20(1).png"
  ],
  "description": "Southland Healthcare Advisors is a healthcare consulting firm providing tailored advisory and implementation support to help healthcare organizations strengthen performance, reduce risk, and improve revenue integrity.",
  "telephone": "+1-904-206-8125",
  "email": "info@southlandhca.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "62 Oakwood Road",
    "addressLocality": "Jacksonville Beach",
    "addressRegion": "FL",
    "postalCode": "32250",
    "addressCountry": "US"
  },
  "areaServed": "US",
  "sameAs": [],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-904-206-8125",
      "email": "info@southlandhca.com",
      "contactType": "sales",
      "availableLanguage": "en"
    },
    {
      "@type": "ContactPoint",
      "telephone": "+1-904-206-8125",
      "email": "info@southlandhca.com",
      "contactType": "customer support",
      "availableLanguage": "en"
    }
  ],
  "founder": [
    {
      "@type": "Person",
      "name": "James N. Bailey",
      "email": "james.bailey@southlandhca.com",
      "telephone": "+1-772-418-9506",
      "jobTitle": "Co-Founder"
    },
    {
      "@type": "Person",
      "name": "Jason D. Cernik",
      "email": "jason.cernik@southlandhca.com",
      "telephone": "+1-954-591-6671",
      "jobTitle": "Co-Founder"
    }
  ],
  "foundingDate": "2025",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Healthcare Consulting Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Sales Management & Growth Strategy",
          "description": "Tailored consulting to enhance sales processes, optimize team performance, and drive sustainable growth for healthcare organizations."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Remote Physiological Monitoring (RPM) Programs",
          "description": "Implementation support for Remote Physiological Monitoring programs that enable real-time patient monitoring from home and proactive care."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mergers and Acquisitions",
          "description": "Advisory support for negotiations, due diligence, and integration to help healthcare organizations navigate mergers and acquisitions."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Managed Care Contracting",
          "description": "Consulting to evaluate and negotiate managed care contracts that enhance reimbursement and support operational goals."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Healthcare Business Process Outsourcing",
          "description": "Operational outsourcing solutions for billing, coding, and customer service to improve efficiency and reduce costs."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Operational & Workflow Optimization",
          "description": "Workflow optimization and process redesign to elevate performance, reduce costs, and enhance service delivery."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Policies & Procedures Development",
          "description": "Development of clear, effective policies and procedures that support compliance, risk management, and operational efficiency."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Call Center Scripting & Training",
          "description": "Custom call center scripting and training to improve customer interactions, consistency, and satisfaction."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Order Processing Workflow Design",
          "description": "Design and optimization of order processing workflows to reduce errors and improve delivery times."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Employee Performance Improvement",
          "description": "Consulting focused on enhancing employee skills, productivity, and satisfaction to improve organizational performance."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Driving Reorder Rates & Patient Engagement",
          "description": "Strategies to strengthen reorder processes and patient engagement, improving loyalty and outcomes."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Marketing Strategy & New Business Development",
          "description": "Marketing and business development strategies tailored to healthcare organizations to support sustainable growth."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
