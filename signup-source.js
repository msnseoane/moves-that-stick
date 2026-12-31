// Attribute only explicitly tagged visits. The original form remains the fallback.
(() => {
  const sources = new URLSearchParams(window.location.search).getAll("utm_source");
  if (sources.length !== 1) return;
  const source = sources[0].trim().toLowerCase();
  const forms = new Map([
    ["facebook", "https://docs.google.com/forms/d/e/1FAIpQLSdiykyv3ASzthmhSmLRKweERixSOKgqcIl-eP_VjeCxWsynEg/viewform"],
    ["pinterest", "https://docs.google.com/forms/d/e/1FAIpQLSeAz34gBV870u-JEK_u4lbLYEbrsJipxug_1-D3vTGFnHHMRw/viewform"]
  ]);
  if (!forms.has(source)) return;

  const original = "https://docs.google.com/forms/d/e/1FAIpQLScHUbqKv0tX7o0v7_PCjJgBBPaoZ4Vf-iJ0Yi0RTQ_f8JggnA/viewform";
  const pages = new Set(["index.html", "sentence-fragments.html", "compound-sentence-commas.html"]);
  for (const link of document.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href");
    if (href === original) {
      link.href = forms.get(source);
    } else if (pages.has(href.split(/[?#]/, 1)[0])) {
      // Follow the visit between articles and the homepage without storing an identifier.
      const destination = new URL(href, window.location.href);
      destination.searchParams.set("utm_source", source);
      link.href = destination.href;
    }
  }
})();
