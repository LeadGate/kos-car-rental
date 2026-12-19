import { useEffect, useRef, useState } from "react";
import { keepLocalrentCity } from "../lib/localrentCity";
import { Search } from "lucide-react";

// Mobile-resilience pattern (memory: feedback_widget_mobile_resilience.md, 2026-05-08)
// - requestIdleCallback defer (LCP/CLS budget)
// - omit `&city=` when target city is not in Localrent widget API catalog
//   (empty value → mobile picker; affiliate dashboard sample omits the key)
// - visible fallback link to www.localrent.com for Telegram WebView / Safari ITP
//   environments that block tpembd.com
// - 8s descendant-count failure detector (widget renders via <div>+<a> only,
//   so iframe/input/button/form selectors do NOT work)
// Direct Localrent partner program #18201 (2026-09-27), replacing the TravelPayouts tpembd.com embed.
const WIDGET_SRC = "https://static.localrent.com/widget/v3/app.js";
const WIDGET_DATA: Record<string, string> = { mrc: "true", affiliate: "18201", apikey: "robcross849_gmail_com", apisign: "b98376a9fcb7e1e80ecc8968be00e092", country: "18", city: "334621", border: "false", lang: "en", background: "transparent", logo: "false", header: "false", marker: "kos-car-rental" };

const FALLBACK_URL = "https://www.localrent.com/en/greece/kos/?marker=kos&r=18201";
const FALLBACK_LABEL = "Or browse all Kos rentals on Localrent →";

const AffiliateWidget = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const node = containerRef.current;
    if (!node) return;
    if (node.querySelector("script")) return;

    const load = () => {
      if (!containerRef.current) return;
      const script = document.createElement("script");
      script.async = true;
      script.src = WIDGET_SRC;
      Object.assign(script.dataset, WIDGET_DATA);
      script.charset = "utf-8";
      script.onerror = () => setScriptFailed(true);
      containerRef.current.appendChild(script);
      keepLocalrentCity(containerRef.current, WIDGET_DATA);
      window.setTimeout(() => {
        if (!containerRef.current) return;
        // The Localrent widget renders inside the open shadow root of <mrc-widget>;
        // querySelectorAll("*") does not enter it, so count shadow nodes too
        // (memory feedback_localrent_widget_shadow_dom_false_fallback_2026_10_07).
        const all = Array.from(containerRef.current.querySelectorAll("*"));
        const nodes = all.length + all.reduce((n, el) => n + (el.shadowRoot ? el.shadowRoot.querySelectorAll("*").length : 0), 0);
        if (nodes < 6) {
          setScriptFailed(true);
        }
      }, 8000);
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(load, { timeout: 2000 });
    } else {
      window.setTimeout(load, 1500);
    }
  }, []);

  return (
    <section className="py-8" id="compare-cars">
      <div className="container max-w-3xl mx-auto">
        <div className="bg-background rounded-lg p-6 text-center border border-border shadow-sm">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Search className="text-primary" size={24} />
            <h3 className="text-lg font-bold m-0">Search &amp; Compare Kos Car Rentals</h3>
          </div>
          <div
            ref={containerRef}
            className="my-4 rounded-lg max-w-3xl mx-auto overflow-visible"
          />
          {scriptFailed && (
            <p className="text-muted-foreground text-sm mb-2">
              Widget couldn't load. Use the direct link below.
            </p>
          )}
          <p className="text-muted-foreground text-xs italic mt-3">
            Free cancellation on most vehicles
          </p>
          <p className="text-sm mt-3">
            <a
              href={FALLBACK_URL}
              target="_blank"
              rel="noopener nofollow sponsored"
              className="text-primary underline underline-offset-2 hover:no-underline"
            >
              {FALLBACK_LABEL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AffiliateWidget;
