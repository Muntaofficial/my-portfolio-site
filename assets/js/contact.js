/* ==========================================================================
   CONTACT — static-friendly project brief builder, copy-to-clipboard helpers
   Works on a free static host: no backend, no auto-send. On submit it builds a
   complete email + WhatsApp link, and lets the visitor choose how to send it.
   ========================================================================== */
(function () {
  "use strict";
  const A = window.App;
  if (!A) return;
  const { DATA, ICON, qs, qsa, esc, scrollBehavior, reducedMotion } = A;

  function initContact() {
    const form = qs("#briefForm");
    if (!form) return;
    const select = qs("#projectType");
    const result = qs("#briefResult");
    const message = qs("#bfMessage");
    const nameInput = qs("#bfName");
    const emailInput = qs("#bfEmail");

    /* Keep the service dropdown in sync with data.js */
    if (select) {
      const previous = select.value;
      select.innerHTML = `<option value="">Choose a service…</option>` +
        DATA.services.map((s) => `<option value="${s.id}">${s.title}</option>`).join("") +
        `<option value="other">Something else / not sure yet</option>`;
      if (previous) select.value = previous;
    }

    const fields = {
      name: nameInput,
      email: emailInput,
      projectType: select,
      message
    };

    function setError(field, msg) {
      const input = fields[field];
      const slot = qs(`[data-error-for="${field}"]`, form);
      if (input) {
        input.setAttribute("aria-invalid", msg ? "true" : "false");
        input.closest(".field")?.classList.toggle("has-error", Boolean(msg));
      }
      if (slot) slot.textContent = msg || "";
    }
    function clearErrors() {
      Object.keys(fields).forEach((f) => setError(f, ""));
    }

    function validate() {
      const data = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        projectType: select.value,
        message: message.value.trim()
      };
      let ok = true;
      let firstBad = null;

      if (!data.name) { setError("name", "Please add your name."); ok = false; firstBad = firstBad || nameInput; }
      else setError("name", "");

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email);
      if (!data.email) { setError("email", "Please add your email address."); ok = false; firstBad = firstBad || emailInput; }
      else if (!emailOk) { setError("email", "That email doesn’t look right — check for typos."); ok = false; firstBad = firstBad || emailInput; }
      else setError("email", "");

      if (!data.projectType) { setError("projectType", "Pick the service that fits best (or “Something else”)."); ok = false; firstBad = firstBad || select; }
      else setError("projectType", "");

      if (!data.message) { setError("message", "Tell me a little about the idea."); ok = false; firstBad = firstBad || message; }
      else if (data.message.length < 12) { setError("message", "A sentence or two helps me give you a useful reply."); ok = false; firstBad = firstBad || message; }
      else setError("message", "");

      return { ok, data, firstBad };
    }

    Object.values(fields).forEach((input) => {
      if (!input) return;
      const evt = input.tagName === "SELECT" ? "change" : "input";
      input.addEventListener(evt, () => {
        if (input.getAttribute("aria-invalid") === "true") {
          // Re-validate only this field's message (keep others as-is).
          const key = Object.keys(fields).find((k) => fields[k] === input);
          if (key === "email") {
            const v = input.value.trim();
            if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) setError("email", "");
          } else if (input.value.trim()) {
            setError(key, "");
          }
        }
      });
    });

    function buildBrief(data) {
      const serviceLabel = select.options[select.selectedIndex]?.textContent || "General inquiry";
      const subject = `Project inquiry — ${serviceLabel} — ${data.name}`;
      const body = [
        "Hi Moontasir,",
        "",
        "I have a project in mind and I’d love to talk about it.",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Service: ${serviceLabel}`,
        "",
        "About the idea:",
        data.message,
        "",
        "Thanks!"
      ].join("\n");
      const mailto = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const waText = `Hi Moontasir, I’m ${data.name} (${data.email}).\nService: ${serviceLabel}\n\n${data.message}`;
      const whatsapp = `https://wa.me/${DATA.profile.whatsapp}?text=${encodeURIComponent(waText)}`;
      return { serviceLabel, subject, body, mailto, whatsapp };
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { ok, data, firstBad } = validate();
      if (!ok) {
        if (firstBad) firstBad.focus({ preventScroll: false });
        return;
      }
      const brief = buildBrief(data);
      if (!result) {
        // Graceful fallback if the result panel is missing from the markup.
        window.location.href = brief.mailto;
        return;
      }
      result.dataset.body = brief.body;
      result.dataset.mailto = brief.mailto;
      result.innerHTML = `
        <div class="brief-head">
          <span class="brief-check">${ICON.check}</span>
          <div><span class="micro-label">Brief ready</span><h3>Your idea is packaged and ready to send.</h3></div>
        </div>
        <p class="brief-note">Nothing has been sent automatically. Open it in your email app, send it on WhatsApp, or copy it into any inbox — everything is already filled in.</p>
        <div class="brief-preview" tabindex="0" aria-label="Preview of your message"><pre>${esc(brief.body)}</pre></div>
        <div class="brief-actions">
          <a class="btn btn-ink" href="${brief.mailto}" id="briefMailto">Open in email app ${ICON.arrowUpRight}</a>
          <a class="btn btn-outline" href="${brief.whatsapp}" target="_blank" rel="noopener">Send on WhatsApp ${ICON.arrowUpRight}</a>
          <button type="button" class="btn btn-outline" data-copy-brief>${ICON.copy}<span>Copy brief</span></button>
        </div>
        <button type="button" class="brief-edit" data-edit-brief>← Edit my answers</button>`;
      form.hidden = true;
      result.hidden = false;
      result.scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
      const firstAction = qs("#briefMailto", result);
      if (firstAction) firstAction.focus({ preventScroll: true });
    });

    if (result) {
      result.addEventListener("click", async (e) => {
        if (e.target.closest("[data-edit-brief]")) {
          result.hidden = true;
          form.hidden = false;
          if (nameInput) nameInput.focus({ preventScroll: true });
          return;
        }
        const copyBtn = e.target.closest("[data-copy-brief]");
        if (copyBtn) {
          const label = qs("span", copyBtn);
          const ok = await A.copyText(result.dataset.body || "");
          copyBtn.classList.toggle("is-copied", ok);
          if (label) label.textContent = ok ? "Copied!" : "Press Ctrl+C";
          clearTimeout(copyBtn._copyTimer);
          copyBtn._copyTimer = setTimeout(() => {
            copyBtn.classList.remove("is-copied");
            if (label) label.textContent = "Copy brief";
          }, 2200);
        }
      });
    }

    // Pre-fill the service from a shareable link, e.g. index.html?service=video#contact
    try {
      const params = new URLSearchParams(window.location.search);
      const preferred = params.get("service");
      if (preferred && select && qsa("option", select).some((o) => o.value === preferred)) {
        select.value = preferred;
      }
    } catch (err) { /* URLSearchParams unsupported — ignore */ }
  }

  function initCopyExtras() {
    const copyBtn = qs("#copyEmail");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const label = qs("span", copyBtn);
        const ok = await A.copyText(DATA.profile.email);
        copyBtn.classList.toggle("is-copied", ok);
        if (label) label.textContent = ok ? "Copied!" : DATA.profile.email;
        clearTimeout(copyBtn._copyTimer);
        copyBtn._copyTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (label) label.textContent = "Copy email";
        }, 2200);
      });
    }

    // Service accordion CTA → prefill the contact form and glide down to it.
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-inquire]");
      if (!btn) return;
      const id = btn.dataset.inquire;
      const select = qs("#projectType");
      const form = qs("#briefForm");
      const result = qs("#briefResult");
      if (select && qsa("option", select).some((o) => o.value === id)) select.value = id;
      if (result && form && !result.hidden) { result.hidden = true; form.hidden = false; }
      const contact = qs("#contact");
      A.scrollToEl(contact);
      const message = qs("#bfMessage");
      if (message) {
        setTimeout(() => message.focus({ preventScroll: true }), reducedMotion.matches ? 60 : 600);
      }
    });

    // Home link from the logo / in-page nav should scroll smoothly when already on the page.
    qsa('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = qs(id);
        if (!target) return;
        e.preventDefault();
        A.scrollToEl(target);
        if (history.pushState) history.pushState(null, "", id);
      });
    });

    // When arriving from work.html#about (or any hash) the dynamic sections above
    // may have just rendered — re-align the scroll position once everything settles.
    if (location.hash) {
      const target = qs(location.hash);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "auto", block: "start" }), 120);
    }
  }

  function bootContact() {
    initContact();
    initCopyExtras();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootContact);
  else bootContact();
})();
