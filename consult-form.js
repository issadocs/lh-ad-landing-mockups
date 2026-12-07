/* Legal Hero consult form — reusable mockup component.
   Auto-mounts every [data-consult-form] on the page:
     LHConsultForm.mount(el, { formId: "home-top", liveShortcode: "[fluentform id=\"1\"]" })
   Does not submit anywhere. */
(function (global) {
  "use strict";

  function note(html) {
    return (
      '<!-- REVIEW-NOTE START -->' +
      '<aside class="review-note" role="note">' +
        '<p class="review-note-label">REVIEWER NOTE</p>' +
        '<div class="review-note-body">' + html + "</div>" +
      "</aside>" +
      "<!-- REVIEW-NOTE END -->"
    );
  }

  function formMarkup(idPrefix) {
    return (
      "<h2>Request a Free Consultation</h2>" +
      '<p class="form-intro">Tell David a little about what you need. Prefer to talk? <a href="tel:3148163081">Call (314) 816-3081</a>.</p>' +
      '<form action="#" method="post" novalidate aria-label="Free consultation request (mockup only — does not submit)">' +
        '<div class="field"><label for="' + idPrefix + '-name">Name</label>' +
        '<input id="' + idPrefix + '-name" type="text" name="name" autocomplete="name" required></div>' +
        '<div class="field-row-3">' +
          '<div class="field"><label for="' + idPrefix + '-phone">Phone number</label>' +
          '<input id="' + idPrefix + '-phone" type="tel" name="phone" autocomplete="tel" required></div>' +
          '<div class="field"><label for="' + idPrefix + '-email">Email address</label>' +
          '<input id="' + idPrefix + '-email" type="email" name="email" autocomplete="email" required></div>' +
          '<div class="field"><label for="' + idPrefix + '-matter">What do you need help with?</label>' +
          '<select id="' + idPrefix + '-matter" name="matter" required>' +
            '<option value="">Select one</option>' +
            "<option>Estate planning</option>" +
            "<option>Probate</option>" +
            "<option>Heirship</option>" +
            "<option>Other</option>" +
          "</select></div>" +
        "</div>" +
        '<div class="field"><label for="' + idPrefix + '-message">Anything you&rsquo;d like to share? <span class="optional-label">(optional, no confidential details)</span></label>' +
        '<textarea id="' + idPrefix + '-message" name="message" rows="3"></textarea>' +
        '<p class="small-print">Please don&rsquo;t include confidential details or anything urgent. For urgent matters, <a href="tel:3148163081">call (314) 816-3081</a>.</p></div>' +
        '<button class="btn btn-green" type="submit">Request a Free Consultation</button>' +
      "</form>" +
      '<p class="small-print">Submitting this form does not create an attorney-client relationship.</p>' +
      '<div class="form-success" hidden>' +
        "<p>Thank you. We received your request. David&rsquo;s office will contact you during business hours, Monday through Friday, 8 a.m. to 5 p.m. If you need to reach David sooner, please <a href=\"tel:3148163081\">call (314) 816-3081</a>. Sending this form does not create an attorney-client relationship.</p>" +
      "</div>"
    );
  }

  function mount(el, options) {
    if (!el || el.getAttribute("data-mounted") === "1") return;
    options = options || {};
    var formId = options.formId || el.getAttribute("data-form-id") || "home-top";
    var idPrefix = (options.idPrefix || formId).replace(/[^A-Za-z0-9_-]/g, "-");
    var liveShortcode = options.liveShortcode || el.getAttribute("data-live-shortcode") || "";
    el.classList.add("form-card", "home-form", "consult-form");
    if (!el.id) el.id = idPrefix + "-form";
    var annotation =
      "<p>This is the reusable consultation form component, built once and reused on every page. " +
      "On a live site, a successful submit would redirect to <code>/thank-you/?form=" + formId +
      "</code>, carry its own <code>form_id</code> (<code>" + formId +
      "</code>), and send notifications to info@golegalhero.com (that address is for developers only and is not shown in the form or the success message). " +
      "This form does not submit anywhere.</p>";
    if (liveShortcode) {
      annotation +=
        "<p>The live build uses the real Fluent form shortcode <code>" +
        liveShortcode.replace(/</g, "&lt;").replace(/>/g, "&gt;") +
        "</code> in this spot.</p>";
    }
    el.innerHTML = formMarkup(idPrefix) + note(annotation);
    var form = el.querySelector("form");
    var success = el.querySelector(".form-success");
    var intro = el.querySelector(".form-intro");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!form.checkValidity()) {
        form.reportValidity();
        return false;
      }
      form.hidden = true;
      if (intro) intro.hidden = true;
      success.hidden = false;
      return false;
    });
    el.setAttribute("data-mounted", "1");
  }

  function mountAll() {
    document.querySelectorAll("[data-consult-form]").forEach(function (el) {
      mount(el, {
        formId: el.getAttribute("data-form-id"),
        liveShortcode: el.getAttribute("data-live-shortcode")
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }

  global.LHConsultForm = { mount: mount, mountAll: mountAll };
})(window);
