# mail-obscure

A tiny, zero-dependency JavaScript snippet that lets you display your email address on a website without hardcoding it in the source. Email scrapers that scan HTML or JavaScript source files won't find it — the address only exists in memory at runtime, assembled after a short delay.

## How it works

Your email is stored as an array of character codes. When the page loads, a timer fires after a configurable delay, the array is decoded in memory, and the resulting address is injected into the DOM elements you specify. Nothing in the page source ever contains a recognisable email address.

## Usage

### 1. Encode your email

Open your browser's developer console (F12) and run:

```js
"hello@example.com".split('').map(c => c.charCodeAt(0))
```

Copy the resulting array.

### 2. Add your target elements

Place elements wherever you want the email to appear. Put them **before** the script tag so they exist in the DOM when the script runs:

```html
<a id="contact-email"></a>
<span class="footer-mail"></span>
```

`<a>` elements will have their `href` set to `mailto:...` and their text set to the address. Any other element will have its text content set to the address.

### 3. Copy the script into your HTML

Copy the full contents of `mail-obscure.js` into a `<script>` tag at the end of `<body>`, then fill in the `CONFIG` block at the top:

```html
<script>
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
    email: [104, 101, 108, 108, 111, 64, 101, 120, 97, 109, 112, 108, 101, 46, 99, 111, 109],
    delay: 1500,
    targets: [
      "#contact-email",
      ".footer-mail"
    ]
  };

  // ... paste the rest of mail-obscure.js here
})();
</script>
```

- **`email`** — the char code array you generated in step 1
- **`delay`** — milliseconds before the address appears (default: 1500)
- **`targets`** — CSS selectors for elements that should show the email

See [example.html](example.html) for a complete working page.

## What this protects against

- HTML source scrapers (the address is never in the HTML)
- JavaScript source scanners looking for `@` or `.com` patterns
- Bots that do not execute JavaScript
- Bots that execute JavaScript but bail out before timers fire

## What this does not protect against

A determined scraper that fully executes the page, waits for timers, and inspects the DOM will still find the address. This tool raises the cost of scraping — it is not a cryptographic guarantee.

## License

See [LICENSE](LICENSE).
