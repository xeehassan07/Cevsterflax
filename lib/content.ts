/**
 * Single source of truth for all page copy.
 * Edit here - nothing is hardcoded inside components.
 *
 * Copy is verbatim from cevsterflax-homepage-content.md.
 */

/* ------------------------------------------------------------------ meta */
export const site = {
  url: "https://cevsterflax-ai.com/",
  name: "Cevsterflax",
  email: "support@cevsterflax-ai.com",
} as const;

export const meta = {
  title: "Cevsterflax | AI Trading Platform - Crypto, Forex & Stocks",
  description:
    "Trade crypto, forex, stocks, and commodities with Cevsterflax. AI-assisted signals, automated trading, bank-grade security, and a 350 CAD minimum deposit.",
  ogTitle: "Cevsterflax | AI Trading Platform - Crypto, Forex & Stocks",
  ogDescription:
    "Trade crypto, forex, stocks, and commodities with Cevsterflax. AI-assisted signals, automated trading, bank-grade security, and a 350 CAD minimum deposit.",
  ogImage:
    "https://cevsterflax-ai.com/static/img/platform/cevsterflax-trading-platform-mobile.png",
  canonical: "https://cevsterflax-ai.com/",
} as const;

/* ------------------------------------------------------------------- nav */
export type NavLink = { label: string; href: string };

export const nav = {
  links: [
    { label: "Home", href: "/" },
    { label: "Product", href: "/product" },
    { label: "Offer", href: "/offer" },
    { label: "Guides", href: "/blog" },
    { label: "Reviews", href: "/cevsterflax-review-scam-legit" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ] satisfies NavLink[],
  cta: { label: "Get Started", href: "/register" },
} as const;

/* ------------------------------------------------------------------ hero */
export const hero = {
  eyebrow: "AI TRADING PLATFORM",
  title: "Trade Crypto, Forex & Stocks With AI",
  subtitle:
    "Cevsterflax brings AI-assisted signals, automated trading, and multi-market access together in one clean platform - so you can trade with clarity and confidence.",
  cta: { label: "Start trading - 350 CAD min.", href: "/register" },
  // Benefit checklist shown under the hero CTA (verbatim feature titles).
  points: [
    "Bank-Grade Security",
    "AI Market Signals",
    "Automated Trading",
    "Multi-Market Access",
  ],
  form: {
    heading: "Open Your Account In 2 Minutes",
    button: "Create free account",
    successTitle: "You're already registered",
    successBody:
      "Your request with Cevsterflax has been received. Please wait for a call from our manager.",
  },
  // Live platform preview header (decorative market readout)
  preview: {
    pair: "BTC/USDT",
    price: "$67,630",
    change: "+1.24%",
  },
} as const;

/* ----------------------------------------------------------- stats bar */
export type Stat = {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 350, suffix: " CAD", label: "Minimum deposit" },
  { value: 24, suffix: "/7", label: "Professional support" },
  { value: 4, suffix: "", label: "Markets in one account" },
  { value: 1, suffix: "-3", label: "Business-day withdrawals" },
];

/* ------------------------------------------------------------- platform */
export const platform = {
  image: {
    src: "/static/img/platform/cevsterflax-trading-platform-mobile.png",
    alt: "Cevsterflax trading platform on mobile - live BTC/USDT chart, order book, and buy/sell interface",
    width: 494,
    height: 968,
  },
  eyebrow: "Trading platform",
  h2: ["Professional Charts.", "Mobile-Ready."],
  body: "A clean interface built like a modern exchange - live BTC/USDT data, portfolio tracking, and one-tap execution. Designed to build confidence from your first login.",
  list: [
    "Real-Time Candlestick Charts",
    "Portfolio & P/L At A Glance",
    "Secure Account Dashboard",
  ],
  cta: { label: "Try the platform", href: "/register" },
} as const;

/* ------------------------------------------------------------ features */
export type Feature = {
  icon: string; // maps to a lucide icon key in <FeatureIcon />
  title: string;
  body: string;
};

export const features = {
  eyebrow: "WHY CEVSTERFLAX",
  h2: "Everything You Need To Trade With Confidence",
  body: "Security, speed, and intelligence - working together in one platform that keeps you in control.",
  items: [
    {
      icon: "shield",
      title: "Bank-Grade Security",
      body: "SSL encryption, two-factor authentication, and secure fund handling protect your account and capital at every step.",
    },
    {
      icon: "signal",
      title: "AI Market Signals",
      body: "Real-time AI-assisted insights help you spot opportunities and make informed decisions - without chasing the market.",
    },
    {
      icon: "bot",
      title: "Automated Trading",
      body: "Configure AI bots to follow your strategy around the clock, while you stay in control of every trade.",
    },
    {
      icon: "globe",
      title: "Multi-Market Access",
      body: "Trade crypto, forex, stocks, and commodities from a single unified account - no switching platforms.",
    },
    {
      icon: "zap",
      title: "Low-Latency Execution",
      body: "Optimized infrastructure keeps order execution stable and responsive, even during busy market hours.",
    },
    {
      icon: "layout",
      title: "Clean Interface",
      body: "A minimal, focused design that removes the clutter so you can concentrate on your strategy.",
    },
  ] satisfies Feature[],
} as const;

/* --------------------------------------------------------- live markets */
export type Ticker = {
  symbol: string;
  pair: string;
  price: number;
  changePct: number;
  decimals: number;
  spark: number[]; // decorative seed series for the sparkline
};

export const markets = {
  eyebrow: "LIVE MARKETS",
  h2: "Trade Bitcoin, Ethereum, And More",
  body: "Real-time prices, advanced indicators, and a professional-grade view of the markets you care about.",
  // Benefit checklist under the markets copy (verbatim feature titles).
  points: [
    "Real-Time Candlestick Charts",
    "Low-Latency Execution",
    "Clean Interface",
    "Portfolio & P/L At A Glance",
  ],
  cta: { label: "Get market access", href: "/register" },
  widgetLabel: "MARKETS · LIVE",
  tickers: [
    {
      symbol: "BTC",
      pair: "BTC/USD",
      price: 67630,
      changePct: -0.06,
      decimals: 0,
      spark: [34, 33, 35, 34, 36, 35, 37, 38, 37, 39, 38, 40, 41, 40, 42, 41, 43, 42, 44, 43],
    },
    {
      symbol: "ETH",
      pair: "ETH/USD",
      price: 3554,
      changePct: 0.1,
      decimals: 0,
      spark: [30, 32, 31, 33, 35, 34, 36, 35, 37, 39, 38, 40, 39, 41, 42, 41, 43, 44, 43, 45],
    },
    {
      symbol: "SOL",
      pair: "SOL/USD",
      price: 148.87,
      changePct: 0.27,
      decimals: 2,
      spark: [28, 30, 29, 32, 31, 34, 33, 36, 35, 38, 40, 39, 42, 44, 43, 46, 45, 48, 47, 50],
    },
    {
      symbol: "XRP",
      pair: "XRP/USD",
      price: 0.6276,
      changePct: 0.13,
      decimals: 4,
      spark: [26, 27, 26, 28, 29, 28, 30, 31, 30, 32, 33, 32, 34, 33, 35, 36, 35, 37, 36, 38],
    },
  ] satisfies Ticker[],
} as const;

/* ------------------------------------------------------- getting started */
export type Step = { title: string; body: string };

export const steps = {
  eyebrow: "GETTING STARTED",
  h2: "From Signup To Your First Trade In Minutes",
  body: "A guided path - no complexity, no guesswork.",
  items: [
    {
      title: "Create Your Account",
      body: "Sign up with your details and get instant, secure access to the platform.",
    },
    {
      title: "Verify Your Email",
      body: "Confirm your address to unlock the full trading environment.",
    },
    {
      title: "Fund Your Account",
      body: "Deposit a minimum of 350 CAD via bank transfer, card, or e-wallet.",
    },
    {
      title: "Set Your Strategy",
      body: "Define risk level and preferences - go manual or let AI automation handle execution.",
    },
    {
      title: "Start Trading",
      body: "Enter the market with live charts, tools, and support whenever you need it.",
    },
  ] satisfies Step[],
  cta: { label: "Open account now", href: "https://vectorai360.com/" },
} as const;

/* -------------------------------------------------------- funding / pay */
export type PaymentBadge = { src: string; alt: string; width: number; height: number };

export const payments: PaymentBadge[] = [
  { src: "/static/img/payments/visa.svg", alt: "Visa - accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/mastercard.svg", alt: "Mastercard - accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/paypal.svg", alt: "PayPal - accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/applepay.svg", alt: "Apple Pay - accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/googlepay.svg", alt: "Google Pay - accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/banktransfer.svg", alt: "Bank transfer and SEPA - accepted on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/ssl-secured.svg", alt: "256-bit SSL encryption - secure data transfer on Cevsterflax", width: 48, height: 48 },
];

export const funding = {
  eyebrow: "FUNDING",
  h2: "Deposit With Methods You Already Trust",
  body: "Cards, e-wallets, and bank transfers - secured with SSL encryption.",
  label: "SECURE PAYMENTS ACCEPTED",
} as const;

/* ---------------------------------------------------------------- faq */
export type FaqItem = { question: string; answer: string };

export const faq = {
  eyebrow: "FAQ",
  h2: "Common Questions",
  items: [
    {
      question: "Is Cevsterflax safe and legitimate?",
      answer:
        "Yes. Cevsterflax uses SSL encryption, two-factor authentication, and secure payment processing. Fees are shown before every transaction, and our terms and privacy policy are published on the site. Like all trading, results are not guaranteed - you should only invest what you can afford to lose.",
    },
    {
      question: "How much money do I need to start trading?",
      answer:
        "The minimum deposit is 350 CAD. You can fund your account by bank transfer, card, or e-wallet. There are no hidden fees, and any withdrawal charges or timelines are shown upfront before you confirm.",
    },
    {
      question: "Can beginners trade on Cevsterflax?",
      answer:
        "Yes. Cevsterflax is designed for beginners and experienced traders alike. Guided onboarding, simple tutorials, and AI-assisted tools help you learn at your own pace, with 24/7 support if you need it.",
    },
    {
      question: "What markets can I trade?",
      answer:
        "You can trade cryptocurrencies, forex, global stocks, and commodities from a single account. Real-time data and integrated analytics support both manual and automated trading strategies.",
    },
    {
      question: "How do withdrawals work?",
      answer:
        "Request a withdrawal anytime from your dashboard. Processing usually takes 1-3 business days depending on your payment method. Applicable fees and timelines are always shown before you confirm.",
    },
    {
      question: "Does Cevsterflax support automated trading?",
      answer:
        "Yes. You can configure AI-assisted bots with your own risk preferences and let them follow your strategy around the clock, or trade manually - and switch between the two at any time.",
    },
  ] satisfies FaqItem[],
} as const;

/* --------------------------------------------------------------- specs */
export type Spec = { item: string; detail: string };

export const specs = {
  eyebrow: "PLATFORM",
  h2: "Core Capabilities At A Glance",
  rows: [
    { item: "AI Trading Engine", detail: "Advanced market analysis powered by machine learning" },
    { item: "Funding Methods", detail: "Credit cards, bank transfers, PayPal, e-wallets" },
    { item: "Device Access", detail: "Web, tablet, and mobile - fully responsive" },
    { item: "Account Security", detail: "SSL encryption and two-factor authentication" },
    { item: "Markets", detail: "Crypto, forex, stocks, commodities" },
    { item: "Onboarding", detail: "Fast account setup with guided verification" },
    { item: "Support", detail: "Professional 24/7 assistance - Contact us" },
  ] satisfies Spec[],
  contact: { label: "Contact us", href: "/contact" },
} as const;

/* --------------------------------------------------------- final CTA band */
export const finalCta = {
  h2: "Ready To Trade On A Platform Built For Clarity?",
  body: "Join private traders and businesses who buy, sell, and manage digital assets with confidence.",
  form: {
    heading: "Create Your Free Account",
    button: "Create free account",
    successTitle: "You're already registered",
    successBody:
      "Your request with Cevsterflax has been received. Please wait for a call from our manager.",
  },
} as const;

/* --------------------------------------------------------------- form */
export const form = {
  legal: {
    prefix: "By submitting your details you agree to our",
    privacy: { label: "Privacy Policy", href: "/privacy" },
    terms: { label: "Terms of Use", href: "/terms" },
    and: "and",
  },
  fields: {
    fname: { label: "First name", name: "fname", placeholder: "John" },
    lname: { label: "Last name", name: "lname", placeholder: "Smith" },
    email: { label: "Email", name: "email", placeholder: "you@email.com" },
    fullphone: { label: "Phone", name: "fullphone", placeholder: "506-234-5678" },
  },
  phone: {
    label: "Phone",
    countryLabel: "Country code",
    defaultIso: "CA",
    codes: [
      { iso: "AR", dial: "+54", label: "Argentina" },
      { iso: "AU", dial: "+61", label: "Australia" },
      { iso: "AT", dial: "+43", label: "Austria" },
      { iso: "BD", dial: "+880", label: "Bangladesh" },
      { iso: "BE", dial: "+32", label: "Belgium" },
      { iso: "BR", dial: "+55", label: "Brazil" },
      { iso: "BG", dial: "+359", label: "Bulgaria" },
      { iso: "CA", dial: "+1", label: "Canada" },
      { iso: "CL", dial: "+56", label: "Chile" },
      { iso: "CN", dial: "+86", label: "China" },
      { iso: "CO", dial: "+57", label: "Colombia" },
      { iso: "CZ", dial: "+420", label: "Czechia" },
      { iso: "DK", dial: "+45", label: "Denmark" },
      { iso: "EG", dial: "+20", label: "Egypt" },
      { iso: "FI", dial: "+358", label: "Finland" },
      { iso: "FR", dial: "+33", label: "France" },
      { iso: "DE", dial: "+49", label: "Germany" },
      { iso: "GR", dial: "+30", label: "Greece" },
      { iso: "HK", dial: "+852", label: "Hong Kong" },
      { iso: "HU", dial: "+36", label: "Hungary" },
      { iso: "IN", dial: "+91", label: "India" },
      { iso: "ID", dial: "+62", label: "Indonesia" },
      { iso: "IE", dial: "+353", label: "Ireland" },
      { iso: "IL", dial: "+972", label: "Israel" },
      { iso: "IT", dial: "+39", label: "Italy" },
      { iso: "JP", dial: "+81", label: "Japan" },
      { iso: "KE", dial: "+254", label: "Kenya" },
      { iso: "MY", dial: "+60", label: "Malaysia" },
      { iso: "MX", dial: "+52", label: "Mexico" },
      { iso: "NL", dial: "+31", label: "Netherlands" },
      { iso: "NZ", dial: "+64", label: "New Zealand" },
      { iso: "NG", dial: "+234", label: "Nigeria" },
      { iso: "NO", dial: "+47", label: "Norway" },
      { iso: "PK", dial: "+92", label: "Pakistan" },
      { iso: "PE", dial: "+51", label: "Peru" },
      { iso: "PH", dial: "+63", label: "Philippines" },
      { iso: "PL", dial: "+48", label: "Poland" },
      { iso: "PT", dial: "+351", label: "Portugal" },
      { iso: "RO", dial: "+40", label: "Romania" },
      { iso: "SA", dial: "+966", label: "Saudi Arabia" },
      { iso: "SG", dial: "+65", label: "Singapore" },
      { iso: "ZA", dial: "+27", label: "South Africa" },
      { iso: "KR", dial: "+82", label: "South Korea" },
      { iso: "ES", dial: "+34", label: "Spain" },
      { iso: "SE", dial: "+46", label: "Sweden" },
      { iso: "CH", dial: "+41", label: "Switzerland" },
      { iso: "TH", dial: "+66", label: "Thailand" },
      { iso: "TR", dial: "+90", label: "Turkey" },
      { iso: "UA", dial: "+380", label: "Ukraine" },
      { iso: "AE", dial: "+971", label: "United Arab Emirates" },
      { iso: "GB", dial: "+44", label: "United Kingdom" },
      { iso: "US", dial: "+1", label: "United States" },
      { iso: "VN", dial: "+84", label: "Vietnam" },
    ],
  },
  hidden: {
    language: "language",
    phone_country: "phone_country",
    only_countries: "only_countries",
    subid: "subid",
    form_token: "form_token",
    website: "website",
  },
  errors: {
    fname: "Enter your first name",
    lname: "Enter your last name",
    email: "Enter a valid email address",
    phone: "Enter a valid phone number",
    submitFailed: "Something went wrong. Please try again.",
    tooFast: "Please wait a moment and try again.",
    rateLimited: "Too many attempts. Please try again later.",
  },
} as const;

/* -------------------------------------------------------------- footer */
export type FooterColumn = { heading: string; links: NavLink[] };

export const footer = {
  columns: [
    {
      heading: "Product",
      links: [
        { label: "Product", href: "/product" },
        { label: "Offer", href: "/offer" },
        { label: "Guides", href: "/blog" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ] satisfies FooterColumn[],
  disclaimer:
    "Cevsterflax is not responsible for any loss or damage arising from the use of information on this site. Trading financial markets involves risk. Only invest funds you can afford to lose. FX, CFDs, and cryptocurrencies may not be suitable for all investors. Consider seeking advice from a qualified professional before trading.",
  copyright: "© 2026 Cevsterflax. All rights reserved.",
} as const;

/* ------------------------------------------------------ product page */
export const productPage = {
  eyebrow: "Trading Platform",
  title: "The AI Trading Platform For Crypto, Forex & Stocks",
  subtitle:
    "Real-time charts, AI-assisted signals, and automated trading - in one secure account across crypto, forex, stocks, and commodities.",
  features: [
    {
      title: "Real-Time Charts",
      body: "Live price feeds, advanced indicators, and market depth across crypto, forex, and stocks.",
    },
    {
      title: "AI Signal Engine",
      body: "Machine-learning models surface potential setups with clear entry and exit context.",
    },
    {
      title: "Automation Suite",
      body: "Configure automated trading with custom risk parameters - or trade manually, side by side.",
    },
    {
      title: "Risk Controls",
      body: "Stop-loss, take-profit, and position-sizing tools integrated into every workflow.",
    },
    {
      title: "Portfolio Tracker",
      body: "A unified view of holdings, P&L, and allocation across crypto and traditional markets.",
    },
    {
      title: "Learning Hub",
      body: "Guided tutorials and market explainers for beginners and intermediate traders alike.",
    },
  ],
  markets: [
    {
      title: "Cryptocurrency",
      body: "BTC, ETH, and leading altcoins on markets that run 24/7.",
    },
    {
      title: "Forex",
      body: "Major, minor, and exotic currency pairs in a clean, professional interface.",
    },
    {
      title: "Stocks",
      body: "Shares in leading companies, tracked alongside your whole portfolio.",
    },
    {
      title: "Commodities",
      body: "Gold, silver, and energy markets to diversify beyond digital assets.",
    },
  ],
  cta: { label: "Try Cevsterflax free", href: "/register" },
} as const;

/* -------------------------------------------------------- offer page */
export const offerPage = {
  eyebrow: "Offer",
  title: "Get Your Portfolio Tracker - Free With Signup",
  subtitle: "Start with 350 CAD. Scale when you're ready.",
  plan: {
    title: "Starter Access",
    points: ["350 CAD minimum deposit", "Full platform", "AI signals", "24/7 support"],
  },
  details: [
    { label: "What's Included", value: "Live charts, multi-market trading, portfolio tracker, guided onboarding" },
    { label: "Funding", value: "Card, bank transfer, PayPal, e-wallets" },
    { label: "Withdrawals", value: "Anytime · 1-3 business days · Fees shown upfront" },
    { label: "Devices", value: "Web, tablet, mobile - no download required" },
  ],
  form: {
    heading: "Claim Your Offer Now",
    button: "Create free account",
    successTitle: "You're already registered",
    successBody:
      "Your request with Cevsterflax has been received. Please wait for a call from our manager.",
  },
} as const;

/* ----------------------------------------------------- register page */
export const registerPage = {
  eyebrow: "Get started",
  title: "Open Your Trading Account",
  subtitle: "Join thousands of traders. Minimum deposit 350 CAD.",
  perks: [
    "Full platform access - live charts, AI-assisted signals, automation",
    "One secure account across crypto, forex, stocks & commodities",
    "350 CAD minimum deposit to get started",
  ],
  form: {
    heading: "Enter Your Details Below",
    button: "Create free account",
    successTitle: "You're already registered",
    successBody:
      "Your request with Cevsterflax has been received. Please wait for a call from our manager.",
  },
} as const;

/* --------------------------------------------------- thank-you page */
export const thankYouPage = {
  eyebrow: "Request Received",
  title: "Thank You",
  subtitle:
    "Your request with Cevsterflax has been received. Please wait for a call from our manager.",
  cta: { label: "Back to home", href: "/" },
} as const;

/* ------------------------------------------------------- about page */
export const aboutPage = {
  eyebrow: "About",
  title: "About Cevsterflax",
  subtitle:
    "An AI-assisted trading platform for crypto, forex, stocks, and commodities - built to make multi-market trading clearer and more accessible.",
  mission: {
    heading: "Our Mission",
    body: [
      "Cevsterflax brings AI-assisted signals, automated trading tools, and real-time charts together in one secure account. We built it so that both first-time traders and experienced investors can trade crypto, forex, stocks, and commodities with clarity and confidence.",
      "We keep things transparent: fees are shown before you confirm any transaction, and our security uses SSL encryption and two-factor authentication throughout.",
    ],
  },
  pillars: [
    {
      title: "AI-Assisted Insights",
      body: "Machine-learning models surface potential setups with clear entry and exit context.",
    },
    {
      title: "Multi-Market Access",
      body: "Trade crypto, forex, global stocks, and commodities from a single account.",
    },
    {
      title: "Security First",
      body: "SSL encryption, two-factor authentication, and secure payment processing.",
    },
    {
      title: "Transparent Fees",
      body: "Charges are shown before every transaction - no hidden fees on deposits or withdrawals.",
    },
  ],
  cta: {
    title: "Ready To Start?",
    body: "Open an account in minutes and explore the platform for yourself.",
    label: "Create free account",
    href: "/register",
  },
} as const;

/* ----------------------------------------------------- contact page */
export const contactPage = {
  eyebrow: "Contact",
  title: "We're Here To Help",
  subtitle:
    "Professional support around the clock for account, trading, and technical questions.",
  email: {
    label: "Email Support",
    body: "For general inquiries and account assistance:",
  },
  response: {
    label: "Response Time",
    body: "Most requests are answered within a few hours. Urgent trading issues are prioritised.",
  },
  cta: {
    title: "Ready To Start?",
    body: "Open an account in minutes - no call required.",
    label: "Create account",
    href: "/register",
  },
} as const;

/* -------------------------------------------------------- FAQ page */
export const faqPage = {
  eyebrow: "FAQ",
  title: "Frequently Asked Questions",
  subtitle: "Everything you need to know before you start.",
  items: [
    {
      question: "How Do I Get Started?",
      answer:
        "Create an account, verify your email, and deposit a minimum of 350 CAD. You'll get immediate access to charts, tools, and onboarding guides.",
    },
    {
      question: "Is Cevsterflax Safe And Legitimate?",
      answer:
        "We use industry-standard SSL encryption, 2FA, and verified payment processors. Security is built into every layer of the platform.",
    },
    {
      question: "What Are The Fees?",
      answer:
        "Fees are transparent and displayed before you confirm any transaction. No hidden charges on deposits or withdrawals.",
    },
    {
      question: "What Is The Minimum Deposit?",
      answer:
        "The minimum deposit is 350 CAD. You can fund your account by bank transfer, card, or e-wallet, and any withdrawal charges or timelines are shown upfront before you confirm.",
    },
    {
      question: "Can I Use Automated Trading?",
      answer:
        "Yes. Configure AI-assisted bots with your risk preferences, or trade manually - switch anytime.",
    },
    {
      question: "How Do Withdrawals Work?",
      answer:
        "Request a withdrawal from your dashboard. Processing typically takes 1-3 business days depending on your payment method.",
    },
  ],
  cta: { title: "Still Have Questions?", label: "Contact support", href: "/contact" },
} as const;

/* ----------------------------------------------------- reviews page */
export const reviewsPage = {
  eyebrow: "Reviews",
  title: "Cevsterflax Review 2026: Scam or Legit?",
  subtitle:
    "An in-depth, balanced look at the Cevsterflax trading platform - what it does well, what to watch out for, and who it's best suited to.",
  badges: ["Bank-Grade Security", "24/7 Support", "350 CAD Minimum"],
  overview: {
    heading: "What Is Cevsterflax?",
    body: [
      "Cevsterflax is an AI-powered trading platform for crypto, forex, stocks, and commodities. It brings together real-time analytics, AI-assisted market signals, and automated trading inside a clean, browser-based interface designed to keep things simple.",
      "The platform is built to serve a wide range of traders - from complete beginners who want a guided start, to experienced traders looking for faster analysis and multi-market access from a single account.",
    ],
  },
  trust: {
    heading: "Is Cevsterflax Legitimate?",
    body: [
      "Cevsterflax is built around transparency and security. Your data and funds are protected with SSL encryption and two-factor authentication, and every fee is shown before you confirm a transaction.",
      "The platform publishes its full terms and privacy policy, and professional support is available 24/7. Honest risk disclosure matters here - Cevsterflax does not promise guaranteed profits, because no legitimate platform can.",
    ],
    points: [
      "SSL encryption and two-factor authentication",
      "Transparent fees - no hidden charges",
      "24/7 professional support",
      "Published terms and privacy policy",
    ],
  },
  keyFacts: {
    heading: "Key Facts At A Glance",
    body: "The essentials, summarized - so you can compare without the fluff.",
  },
  pros: {
    heading: "Pros",
    items: [
      "AI market signals and automated trading help you move faster",
      "One account covers crypto, forex, stocks, and commodities",
      "Bank-grade security with SSL encryption and two-factor authentication",
      "Low 350 CAD minimum deposit to get started",
      "Clean, beginner-friendly interface with guided onboarding",
      "24/7 professional support",
    ],
  },
  cons: {
    heading: "Cons",
    items: [
      "Trading carries real risk - you can lose the money you deposit",
      "A 350 CAD minimum deposit is required to access live markets",
      "AI signals and automation do not guarantee profits",
      "Past performance does not guarantee future results",
    ],
  },
  gettingStarted: {
    heading: "Getting Started",
    body: "A guided path from signup to your first trade - no complexity, no guesswork.",
  },
  faq: {
    heading: "Common Questions",
  },
  verdict: {
    heading: "Final Verdict",
    body: [
      "Cevsterflax is a legitimate, well-rounded AI trading platform with a low entry point, solid security, and broad market access. The interface is clean enough for beginners and capable enough for more experienced traders.",
      "That said, this is still trading - and trading means risk. Only invest money you can comfortably afford to lose, start with the minimum deposit, and treat AI signals as a helpful tool rather than a guarantee of profit.",
    ],
    cta: { label: "Open Your Account", href: "/register" },
  },
} as const;

/* ----------------------------------------------------- legal pages */
export type LegalSection = { heading: string; body?: string; list?: string[] };

export const privacyPage: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
} = {
  title: "Privacy Policy",
  updated: "Last updated: September 3, 2026",
  intro:
    'This Privacy Policy describes how Cevsterflax ("we", "us") collects and processes personal information when you use our website and services.',
  sections: [
    {
      heading: "Information We Collect",
      body: "We may collect: name, email address, phone number, country of residence, IP address, and information you provide through forms or support requests.",
    },
    {
      heading: "How We Use Your Information",
      list: [
        "To create and manage your account",
        "To provide trading platform access and customer support",
        "To comply with legal and regulatory obligations",
        "To improve our services and prevent fraud",
      ],
    },
    {
      heading: "Data Security",
      body: "We implement technical and organisational measures including SSL encryption and access controls to protect your data.",
    },
    {
      heading: "Your Rights",
      body: "Depending on your jurisdiction, you may have rights to access, correct, or delete your personal data. Contact us to exercise these rights.",
    },
    {
      heading: "Contact",
      body: "Questions about this policy? Email support@cevsterflax-ai.com",
    },
  ],
};

export const termsPage: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
} = {
  title: "Terms of Use",
  updated: "Last updated: September 3, 2026",
  intro:
    "By accessing Cevsterflax you agree to these Terms of Use. If you do not agree, please do not use our services.",
  sections: [
    {
      heading: "Eligibility",
      body: "You must be at least 18 years old and legally permitted to trade financial instruments in your jurisdiction.",
    },
    {
      heading: "Risk Disclosure",
      body: "Trading cryptocurrencies, forex, CFDs, and other financial instruments involves substantial risk of loss. Past performance does not guarantee future results. Only trade with capital you can afford to lose.",
    },
    {
      heading: "Account Responsibilities",
      body: "You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account.",
    },
    {
      heading: "Service Availability",
      body: "We strive for continuous availability but do not guarantee uninterrupted access. Maintenance, market conditions, or technical issues may affect service.",
    },
    {
      heading: "Limitation Of Liability",
      body: "Cevsterflax is not liable for trading losses or damages arising from use of information on this site. Seek independent financial advice where appropriate.",
    },
    {
      heading: "Contact",
      body: "support@cevsterflax-ai.com",
    },
  ],
};

/* ------------------------------------------------------------------ blog */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "cta"; title: string; label: string; href: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date for <time dateTime>
  dateLabel: string; // human-readable date
  readingTime: string;
  category: string;
  cta: { title: string; label: string; href: string };
  blocks: BlogBlock[];
};

export const blog = {
  eyebrow: "Guides",
  title: "Trading Guides & Market Education",
  subtitle:
    "Clear, honest explainers on AI trading, crypto, and multi-market investing - written to help you trade with confidence.",
} as const;

export const blogPosts: BlogPost[] = [
  {
    slug: "how-ai-trading-works",
    title: "How Does AI Trading Work? A Plain-English Guide",
    description:
      "A jargon-free look at how AI trading platforms work - what signals and automation can do, what they can't, and how to use them responsibly.",
    date: "2026-09-07",
    dateLabel: "September 7, 2026",
    readingTime: "6 min read",
    category: "AI Trading",
    cta: {
      title: "Ready to put AI-assisted tools to work?",
      label: "Open your account",
      href: "/register",
    },
    blocks: [
      {
        type: "p",
        text: "AI trading sounds futuristic - and in some ways it is. But the core idea is simpler than most people expect: software looks at market data, finds patterns, and helps you act on them faster than you could on your own. New to Cevsterflax? Read our [full platform review](/cevsterflax-review-scam-legit) first. Here's how it actually works.",
      },
      { type: "h2", text: "What AI trading actually is" },
      {
        type: "p",
        text: "AI trading uses machine-learning models to scan price data, volume, and market movements. The goal isn't to predict the future with certainty - it's to surface signals worth your attention, so you can make decisions with more context and less guesswork.",
      },
      { type: "h2", text: "What AI signals do" },
      {
        type: "p",
        text: "Most AI trading tools focus on a few practical jobs:",
      },
      {
        type: "ul",
        items: [
          "Spotting patterns across large amounts of market data, quickly",
          "Flagging entry and exit points based on your strategy",
          "Automating orders so they execute at the right moment",
          "Monitoring markets around the clock when you can't",
        ],
      },
      { type: "h2", text: "What AI trading cannot do" },
      {
        type: "p",
        text: "This is the part most people get wrong. AI does not guarantee profits, and no honest platform will claim it does. Markets are influenced by news, sentiment, and events that no model can fully predict. Treat AI as a helpful tool, not a crystal ball.",
      },
      {
        type: "ul",
        items: [
          "It cannot guarantee returns or remove risk",
          "It cannot predict sudden market-moving events",
          "It still needs a human to set strategy and manage risk",
        ],
      },
      { type: "h2", text: "How to use AI trading responsibly" },
      {
        type: "p",
        text: "Start small, set clear risk limits, and review your settings regularly. The best approach is to treat automation as a way to save time and stay disciplined - while keeping full control over what you trade and how much you risk. If you want to try AI-assisted tools yourself, [open a free Cevsterflax account](/register).",
      },
      {
        type: "cta",
        title: "See how AI-assisted trading works for yourself",
        label: "Open your account",
        href: "/register",
      },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        text: "AI trading is a tool, not a shortcut to guaranteed returns. Used responsibly, it can help you trade with more speed and consistency. The key is understanding what it can and can't do before you start.",
      },
    ],
  },
  {
    slug: "how-to-start-trading-crypto",
    title: "How to Start Trading Crypto: A Step-by-Step Guide",
    description:
      "New to crypto? This beginner-friendly guide walks through the essentials - from choosing a platform to placing your first trade and managing risk.",
    date: "2026-09-07",
    dateLabel: "September 7, 2026",
    readingTime: "7 min read",
    category: "Beginner",
    cta: {
      title: "Start with a guided platform built for beginners",
      label: "Create your account",
      href: "/register",
    },
    blocks: [
      {
        type: "p",
        text: "Getting started with crypto trading doesn't have to be overwhelming. Follow these steps and you'll have a clear path from signing up to placing your first trade - with your risk under control.",
      },
      { type: "h2", text: "1. Understand the basics before you fund anything" },
      {
        type: "p",
        text: "Take time to learn what cryptocurrencies are, how markets move, and what drives prices. The more you understand before you deposit, the calmer and more deliberate your first trades will be.",
      },
      { type: "h2", text: "2. Choose a platform that fits your level" },
      {
        type: "p",
        text: "Look for a platform with a clean interface, clear fees, and solid security such as SSL encryption and two-factor authentication. If you're new, guided onboarding and 24/7 support matter more than a long list of advanced features. [Open a free Cevsterflax account](/register) to get both from day one.",
      },
      { type: "h2", text: "3. Start with a small, affordable amount" },
      {
        type: "p",
        text: "Only deposit money you can comfortably afford to lose. Starting small lets you learn how the platform works without putting real financial pressure on your decisions.",
      },
      { type: "h2", text: "4. Place your first trade with a plan" },
      {
        type: "p",
        text: "Decide in advance how much you're willing to risk and where you'll take profit or cut losses. A simple plan keeps emotions out of the equation.",
      },
      { type: "h2", text: "5. Review and keep learning" },
      {
        type: "p",
        text: "Check your results regularly, adjust your approach, and keep building your knowledge. Consistent learning matters more than chasing quick wins.",
      },
      {
        type: "cta",
        title: "Ready to take your first step?",
        label: "Create your account",
        href: "/register",
      },
      { type: "h2", text: "A final word on risk" },
      {
        type: "p",
        text: "Crypto prices can move fast in both directions. Never trade with money you need, and never expect guaranteed returns. Treat your first months as a learning experience.",
      },
    ],
  },
  {
    slug: "crypto-vs-forex-vs-stocks",
    title: "Crypto vs Forex vs Stocks: Which Market Should You Trade?",
    description:
      "Crypto, forex, or stocks - where should a new trader start? A balanced comparison of risk, volatility, and how each market works.",
    date: "2026-09-07",
    dateLabel: "September 7, 2026",
    readingTime: "6 min read",
    category: "Education",
    cta: {
      title: "Trade all three markets from one account",
      label: "Explore the platform",
      href: "/register",
    },
    blocks: [
      {
        type: "p",
        text: "Crypto, forex, and stocks each work differently, and each comes with its own risk profile. Here's a straightforward comparison to help you decide where to begin. You can also see [what Cevsterflax supports](/product) across all three markets.",
      },
      { type: "h2", text: "Cryptocurrency" },
      {
        type: "p",
        text: "Crypto markets run 24/7 and are known for high volatility - prices can swing sharply in short periods. That creates opportunity, but it also means higher risk. Crypto suits traders who are comfortable with fast movement and can watch positions closely.",
      },
      { type: "h2", text: "Forex" },
      {
        type: "p",
        text: "Forex is the world's largest market by trading volume, focused on currency pairs like EUR/USD or GBP/USD. It's highly liquid and trades nearly around the clock on weekdays. Movements are often smaller than crypto, but leverage can amplify both gains and losses.",
      },
      { type: "h2", text: "Stocks" },
      {
        type: "p",
        text: "Stocks represent ownership in companies and tend to be driven by earnings, news, and the broader economy. They trade during set market hours, which can make them easier to follow for beginners who prefer a structured schedule.",
      },
      { type: "h2", text: "Which should you choose first?" },
      {
        type: "p",
        text: "There's no single right answer - it depends on your goals, time, and risk tolerance. Many traders start with one market they understand well, then expand. A multi-market platform lets you learn one at a time without switching providers. [Create a free Cevsterflax account](/register) to trade all three markets from one place.",
      },
      {
        type: "cta",
        title: "Trade crypto, forex, and stocks from one account",
        label: "Explore the platform",
        href: "/register",
      },
      { type: "h2", text: "The real key isn't the market - it's risk" },
      {
        type: "p",
        text: "Whatever you trade, the fundamentals are the same: start small, set limits, and never risk money you can't afford to lose. The market you choose matters less than the discipline you bring to it.",
      },
    ],
  },
];
