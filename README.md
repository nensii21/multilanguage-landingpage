## FoodChow Global Landing Page

This is a high-conversion, fully localized SaaS landing page system for **FoodChow**, a white-label food ordering and restaurant management platform.

### Key capabilities

- Global language & region detection with `/[lang-region]/` URLs.
- AI-powered translation pipeline for all content (landing page, future pages, and dynamic content).
- Localized images & hero photography by country and language.
- Responsive, mobile-first, and SEO-optimized with `hreflang` support.

### Getting started

1. Install dependencies:

```bash
npm install
```

2. Set your translation API key (for example, using OpenAI):

```bash
setx OPENAI_API_KEY "your-key-here"   # Windows PowerShell
```

3. Run the development server:

```bash
npm run dev
```

4. Visit `http://localhost:3000` – you will be redirected to a localized URL such as `/en-us/`, `/th-th/`, `/fr-fr/`, or `/ja-jp/` depending on your country and browser language. Use the language switcher in the header to manually change language at any time.

See inline comments in the code for how to plug in your preferred translation and geolocation providers.


