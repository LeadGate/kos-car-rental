// Localrent widget v3 builds its "Find" link with the city NAME only (?pc=ko_lanta).
// Localrent ignores that name and opens the default city of the country (Thailand ->
// Phuket, Spain -> Barcelona). It does honour pickup_city_id, so we add the numeric id
// of the city currently chosen in the widget. Found and verified live 2026-12-19.
// Safe if Localrent fixes the widget: same city, one extra parameter.
type WidgetData = Record<string, string | undefined>;
type City = { id: number; translit?: string };

const toSlug = (s: string) => s.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, "_");

export function keepLocalrentCity(container: HTMLElement | null, data: WidgetData): void {
  if (!container || typeof MutationObserver === "undefined") return;
  const ids: Record<string, string> = {};
  const seen = new WeakSet<Node>();

  const fix = (root: ParentNode) => {
    root.querySelectorAll<HTMLAnchorElement>('a[href*="pc="]').forEach((a) => {
      let u: URL;
      try { u = new URL(a.getAttribute("href") || ""); } catch { return; }
      if (!/(^|\.)localrent\.[a-z]+$/.test(u.hostname)) return;
      const from = ids[toSlug(u.searchParams.get("pc") || "")];
      const to = ids[toSlug(u.searchParams.get("dc") || "")] || from;
      if (!from || (u.searchParams.get("pickup_city_id") === from && u.searchParams.get("dropoff_city_id") === to)) return;
      u.searchParams.set("pickup_city_id", from);
      u.searchParams.set("dropoff_city_id", to);
      a.setAttribute("href", u.toString());
    });
  };
  const roots = () => Array.from(container.querySelectorAll("*")).flatMap((e) => (e.shadowRoot ? [e.shadowRoot] : []));
  const run = () => roots().forEach((r) => {
    if (!seen.has(r)) {
      seen.add(r);
      new MutationObserver(() => fix(r)).observe(r, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
    }
    fix(r);
  });

  new MutationObserver(run).observe(container, { subtree: true, childList: true });
  // Same public list the widget itself loads: every city of the country with its id.
  fetch(`https://www.localrent.com/json/${data.country}/general/?locale=en`)
    .then((r) => r.json())
    .then((j) => {
      const c = j?.city?.cities || {};
      ([c.big || [], c.small || []].flat(2) as City[]).forEach((x) => {
        if (x?.id && x.translit) ids[toSlug(x.translit)] = ids[toSlug(x.translit)] || String(x.id);
      });
      run();
    })
    .catch(() => { /* link stays as the widget made it */ });
}
