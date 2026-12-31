(() => {
  "use strict";
  if (!document.querySelector("script[data-website-id]") && !window.umami) return;

  // Keep only external HTTP(S) origins on pageviews and events.
  function externalOrigin(referrer) {
    if (!referrer) return "";
    try {
      const url = new URL(referrer);
      if (!["http:", "https:"].includes(url.protocol) || url.hostname === location.hostname) return "";
      return url.origin;
    } catch { return ""; }
  }
  window.cleanJourney = (_, payload) => ({
    ...payload, url: location.pathname, referrer: externalOrigin(payload.referrer), search: "", query: ""
  });
  const pending = [];
  let timer;
  function flush() {
    if (!window.umami?.track) return;
    clearInterval(timer);
    while (pending.length) {
      try { Promise.resolve(window.umami.track(...pending.shift())).catch(() => {}); }
      catch { /* Analytics must never interrupt navigation. */ }
    }
  }
  function track(name, data = {}) {
    if (pending.length < 64) pending.push([name, data]);
    flush();
  }
  if (!window.umami?.track) {
    timer = setInterval(flush, 250);
    setTimeout(() => clearInterval(timer), 30000);
    document.querySelector("script[data-website-id]").addEventListener("load", flush);
  }

  function attribution() {
    const q = new URLSearchParams(location.search);
    const medium = (q.get("utm_medium") || "").toLowerCase();
    let host = "";
    try { host = new URL(document.referrer).hostname.replace(/^www\./, ""); } catch {}
    if (host === location.hostname) host = "";
    const source = (q.get("utm_source") || "").toLowerCase();
    const utm = /^[a-z][a-z0-9_-]{0,31}$/.test(source) ? source : "";
    const value = source || host;
    const groups = {
      ai_search: {chatgpt:["chatgpt.com","chat.openai.com","openai"], perplexity:["perplexity.ai"],
        grok:["grok.com","x.ai"], deepseek:["chat.deepseek.com","deepseek.com"],
        claude:["claude.ai"], gemini:["gemini.google.com"], copilot:["copilot.microsoft.com","copilot.bing.com"]},
      search: {google:["google.com"], bing:["bing.com"], duckduckgo:["duckduckgo.com"], ecosia:["ecosia.org"]},
      marketplace: {contra:["contra.com"]}, code: {github:["github.com"]},
      social: {linkedin:["linkedin.com","lnkd.in"], reddit:["reddit.com","redd.it"],
        x:["x.com","twitter.com","t.co"]}
    };
    const result = (source_channel, source_detail) => ({source_channel, source_detail});
    const detail = utm ? "utm:" + utm : host || "direct";
    if (/^(email|newsletter)$/.test(medium || source) ||
        /^(mail.google.com|outlook.live.com|outlook.office.com|mail.yahoo.com)$/.test(value)) return result("email", detail);
    for (const [channel, sites] of Object.entries(groups)) {
      for (const [name, domains] of Object.entries(sites)) {
        if (source === name || domains.some(d => value === d || value.endsWith("." + d)))
          return result(channel, name);
      }
    }
    if (/(^|\.)google\.(?:co\.|com\.)?[a-z]{2}$/.test(value)) return result("search", "google");
    if (/^(organic|cpc|ppc)$/.test(medium)) return result("search", detail);
    if (Object.hasOwn(groups, medium)) return result(medium, detail);
    return result(host || utm ? "referral" : "direct", detail);
  }

  const key = "cleartag.landed";
  let landed = false;
  try {
    landed = !!sessionStorage.getItem(key);
    sessionStorage.setItem(key, "1");
  } catch {}
  if (!landed) track("landing_attribution", attribution());

  document.addEventListener("intake-result", ({detail}) => {
    if (detail === "ok" || detail === "fallback") track("stress_test_form_submit", {status: detail});
  });
  document.addEventListener("click", event => {
    const a = event.target.closest("a[href], #copy-email");
    if (!a) return;
    if (a.id === "copy-email") return track("copy_email");
    if (a.protocol === "mailto:") return track("mailto_click");
    const p = a.pathname;
    if (a.hostname === "contra.com") {
      const target = p.includes("pilot-pack-s-") ? "pilot_s"
        : p.includes("pilot-pack-m-") ? "pilot_m"
        : p.includes("annual-and-esg-") ? "annual_esg_350"
        : p.includes("multilingual-lsp-") ? "lsp_overflow_350"
        : "profile";
      return track("contra_click", {target});
    }
    if (a.origin !== location.origin) return;
    const partner = a.closest("[data-partner-track]");
    const trackId = partner?.dataset.partnerTrack;
    if (/^(lsp|annual_esg|public_sector)$/.test(trackId))
      track("partner_track_click", {track: trackId});
    const guide = p.match(/^\/guides\/(?:([a-z0-9-]{1,100})\/?)?$/);
    if (guide) track("guide_open", {guide: guide[1] || "index"});
    if (a.hreflang || a.closest(".lang-switch") || a.dataset.language || /\/languages\/$/.test(p))
      track("lang_switch", {language: a.hreflang || a.dataset.language || "languages"});
    else if (/\/benchmark\/$/.test(p) && !a.hash) track("benchmark_open");
    else if (/Rate_Card\.pdf$/i.test(p)) track("rate_card_open");
    else if (/Standard_SOW.*\.pdf$/i.test(p)) track("sow_open");
    else if (/_(qa_signoff|qa_certificate|screen_reader_preview|result_card)/.test(p)) track("qa_evidence_open");
    else if (/\.pdf$/i.test(p)) track("sample_pdf_open");
  }, true);
})();
