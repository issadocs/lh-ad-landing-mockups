/* Legal Hero consult form — reusable mockup component.
   Mount with: LHConsultForm.mount(element, { formId: "home-top" });
   Does not submit anywhere. Intended live behavior is documented in the annotation. */
(function (global) {
  "use strict";

  var PHONE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z"/></svg>';

  function formMarkup(idPrefix) {
    return (
      '<h2>Request a Free Consultation</h2>' +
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
            '<option>Estate planning</option>' +
            '<option>Probate</option>' +
            '<option>Heirship</option>' +
            '<option>Other</option>' +
          '</select></div>' +
        '</div>' +
        '<div class="field"><label for="' + idPrefix + '-message">Anything you&rsquo;d like David to know? <span class="optional-label">(optional)</span></label>' +
        '<textarea id="' + idPrefix + '-message" name="message" rows="3"></textarea></div>' +
        '<button class="btn btn-green" type="submit">Request My Free Consultation</button>' +
      '</form>' +
      '<p class="small-print">Please do not include confidential or time-sensitive information.</p>' +
      '<p class="small-print">Submitting this form does not create an attorney-client relationship.</p>' +
      '<div class="form-success" hidden>' +
        '<p>Thank you. Your request is in. David&rsquo;s office will be in touch during business hours, Monday to Friday, 8 a.m. to 5 p.m. If you need to reach David sooner, please <a href="tel:3148163081">call (314) 816-3081</a>. Sending this form does not create an attorney-client relationship.</p>' +
      '</div>' +
      '<p class="form-annotate"><strong>Mockup note:</strong> This is the reusable consultation form component, built once and reused on every page. On a live site, a successful submit would redirect to <code>/thank-you/?form=' +
      '<span data-form-id-slot></span></code>, carry its own <code>form_id</code> (<code><span data-form-id-slot></span></code>), and send notifications to info@golegalhero.com (that address is for developers only and is not shown in the form or the success message). This form does not submit anywhere.</p>'
    );
  }

  function mount(el, options) {
    if (!el) return;
    options = options || {};
    var formId = options.formId || "home-top";
    var idPrefix = options.idPrefix || formId;
    el.classList.add("form-card", "home-form", "consult-form");
    if (el.id === "") el.id = idPrefix + "-form";
    el.innerHTML = formMarkup(idPrefix);
    el.querySelectorAll("[data-form-id-slot]").forEach(function (node) {
      node.textContent = formId;
    });
    var form = el.querySelector("form");
    var success = el.querySelector(".form-success");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!form.checkValidity()) {
        form.reportValidity();
        return false;
      }
      form.hidden = true;
      el.querySelector(".form-intro").hidden = true;
      success.hidden = false;
      return false;
    });
  }

  global.LHConsultForm = { mount: mount };
})(window);
