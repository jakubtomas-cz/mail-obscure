// mail-obscure v1.0.0
(function () {
  // ============================================================
  //  CONFIGURATION — edit the values below
  // ============================================================
  //
  //  To encode your email, open your browser console and run:
  //    "hello@example.com".split('').map(c => c.charCodeAt(0))
  //  Then paste the resulting array into the email field below.
  //
  const CONFIG = {
    email: [
      /* paste your char code array here */
    ],

    // Milliseconds to wait before injecting the email into the page.
    // Increase this to add more delay against fast-bail scrapers.
    delay: 1500,

    // CSS selectors for elements that should display the email.
    // <a> elements will have their href and text set automatically.
    // Any other element will have its text content set.
    targets: ["#contact-email", ".footer-mail"],
  };
  //
  // ============================================================
  //  END CONFIGURATION — do not edit below this line
  // ============================================================

  const decode = (codes) => codes.map((c) => String.fromCharCode(c)).join("");

  const inject = (email, targets) => {
    for (const selector of targets) {
      for (const el of document.querySelectorAll(selector)) {
        if (el.tagName.toLowerCase() === "a") {
          el.href = `mailto:${email}`;
          el.textContent = email;
        } else {
          el.textContent = email;
        }
      }
    }
  };

  setTimeout(() => {
    const email = decode(CONFIG.email);
    inject(email, CONFIG.targets);
  }, CONFIG.delay);
})();
