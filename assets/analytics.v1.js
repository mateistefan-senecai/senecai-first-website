/* Website statistics through Plausible (no cookies, nothing stored on the visitor's device).
 *
 * SWITCHED OFF while PLAUSIBLE_SRC is empty: nothing is loaded and nothing is sent.
 * To switch on, once the privacy policy naming Plausible is live, paste the script address from
 * Plausible (Site settings > General > Site installation), like https://plausible.io/js/pa-xxxx.js,
 * and rename this file (v2, ...), because /assets/* is cached as immutable.
 *
 * Each event sends its name and the page address only. Never add names, emails, companies, form
 * text or checker answers. Events and goals are listed in tools/analytics/README.md. */
(function () {
  var PLAUSIBLE_SRC = "";
  var HOST = "www.senecai.eu"; // previews and local copies are not counted
  var KEEP = /^(utm_(source|medium|campaign|content|term)|ref|source)$/;

  var on = PLAUSIBLE_SRC && location.hostname === HOST;

  /* Forms and checkers call this; it does nothing while switched off. */
  window.senecaiTrack = function (name) { if (on) window.plausible(name); };
  if (!on) return;

  /* Page address with campaign tags only, and the referring site without its page path. */
  function clean(payload) {
    try {
      var u = new URL(payload.u || location.href), kept = new URLSearchParams();
      u.searchParams.forEach(function (v, k) { if (KEEP.test(k)) kept.append(k, v); });
      u.search = kept.toString(); u.hash = "";
      payload.u = u.href;
    } catch (e) { payload.u = location.origin + location.pathname; }
    if (payload.r) try { payload.r = new URL(payload.r).origin; } catch (e) { payload.r = null; }
    return payload;
  }

  var p = window.plausible = window.plausible || function () { (p.q = p.q || []).push(arguments); };
  p.init = p.init || function (o) { p.o = o || {}; };
  p.init({ transformRequest: clean, outboundLinks: false, fileDownloads: false, formSubmissions: false });
  var s = document.createElement("script");
  s.async = true; s.src = PLAUSIBLE_SRC;
  document.head.appendChild(s);

  function onClick(e) {
    if (e.type === "auxclick" && e.button !== 1) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    if (a.hostname === "calendly.com") window.senecaiTrack("Intro call click");
    else if (/\/SenecAI-Global-AI-Policy-Report-[^/]*\.pdf$/.test(a.pathname)) window.senecaiTrack("Report downloaded");
    else if (/(^|\.)legalup\.ro$/.test(a.hostname) && /webinar/.test(a.pathname)) window.senecaiTrack("Webinar click");
  }
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);
})();
