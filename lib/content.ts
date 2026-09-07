/**
 * Single source of truth for all page copy.
 * Edit here — nothing is hardcoded inside components.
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
  title: "Cevsterflax | AI-Powered Trading Platform",
  description:
    "Trade crypto, forex, and global markets with Cevsterflax. Real-time analytics, AI-assisted signals, and a platform built for speed and clarity.",
  ogTitle: "Cevsterflax | AI-Powered Trading Platform",
  ogDescription:
    "Trade crypto, forex, and global markets with Cevsterflax. Real-time analytics, AI-assisted signals, and a platform built for speed and clarity.",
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
    { label: "Reviews", href: "/cevsterflax-review-scam-legit" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ] satisfies NavLink[],
  cta: { label: "Get Started", href: "/register" },
} as const;

/* ------------------------------------------------------------------ hero */
export const hero = {
  eyebrow: "AI TRADING PLATFORM",
  title: "Trade Smarter. Move Faster.",
  subtitle:
    "A new standard in crypto and multi-market trading. Advanced security, transparent fees, AI-driven insights, and an interface that stays out of your way.",
  cta: { label: "Start trading — 350 CAD min.", href: "/register" },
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
  { value: 70, suffix: "+", label: "Currencies available" },
  { value: 42, suffix: "m", label: "Verified users" },
  { value: 440, prefix: "$", suffix: "m", label: "Trading volume" },
  { value: 100, suffix: "+", label: "Countries supported" },
];

/* ------------------------------------------------------------- platform */
export const platform = {
  image: {
    src: "/static/img/platform/cevsterflax-trading-platform-mobile.png",
    alt: "Cevsterflax trading platform on mobile — live BTC/USDT chart, order book, and buy/sell interface",
    width: 494,
    height: 968,
  },
  eyebrow: "Trading platform",
  h2: ["Professional Charts.", "Mobile-Ready."],
  body: "A clean interface built like a modern exchange — live BTC/USDT data, portfolio tracking, and one-tap execution. Designed to build confidence from your first login.",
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
  body: "Security, speed, and intelligence — combined in one clean platform designed for modern traders.",
  items: [
    {
      icon: "shield",
      title: "Bank-Grade Security",
      body: "SSL encryption, 2FA, and secure fund handling protect your data and capital at every step.",
    },
    {
      icon: "signal",
      title: "AI Market Signals",
      body: "Accurate, real-time insights help you spot opportunities and make informed decisions faster.",
    },
    {
      icon: "bot",
      title: "Automated Trading",
      body: "AI-powered bots work around the clock to execute strategies efficiently while you stay in control.",
    },
    {
      icon: "globe",
      title: "Multi-Market Access",
      body: "Trade crypto, forex, stocks, and commodities from a single unified environment.",
    },
    {
      icon: "zap",
      title: "Low-Latency Execution",
      body: "Optimized infrastructure delivers stable order execution even during peak market activity.",
    },
    {
      icon: "layout",
      title: "Clean Interface",
      body: "Minimal design that reduces noise so you can focus on strategy, not navigation.",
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
  body: "A guided path — no complexity, no guesswork.",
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
      body: "Define risk level and preferences — go manual or let AI automation handle execution.",
    },
    {
      title: "Start Trading",
      body: "Enter the market with live charts, tools, and support whenever you need it.",
    },
  ] satisfies Step[],
  cta: { label: "Open account now", href: "/register" },
} as const;

/* -------------------------------------------------------- funding / pay */
export type PaymentBadge = { src: string; alt: string; width: number; height: number };

export const payments: PaymentBadge[] = [
  { src: "/static/img/payments/visa.svg", alt: "Visa — accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/mastercard.svg", alt: "Mastercard — accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/paypal.svg", alt: "PayPal — accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/applepay.svg", alt: "Apple Pay — accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/googlepay.svg", alt: "Google Pay — accepted payment method on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/banktransfer.svg", alt: "Bank transfer and SEPA — accepted on Cevsterflax", width: 150, height: 150 },
  { src: "/static/img/payments/ssl-secured.svg", alt: "256-bit SSL encryption — secure data transfer on Cevsterflax", width: 48, height: 48 },
];

export const funding = {
  eyebrow: "FUNDING",
  h2: "Deposit With Methods You Already Trust",
  body: "Cards, e-wallets, and bank transfers — secured with SSL encryption.",
  label: "SECURE PAYMENTS ACCEPTED",
} as const;

/* ------------------------------------------------------------ partners */
export type Partner = { src: string; alt: string };

export const partners = {
  eyebrow: "TRUSTED INFRASTRUCTURE",
  h2: "Built On Industry-Standard Partners",
  items: [
    { src: "/static/img/partners/partner-1.svg", alt: "Coinbase — technology infrastructure partner" },
    { src: "/static/img/partners/partner-2.svg", alt: "TradingView — market data partner" },
    { src: "/static/img/partners/partner-3.svg", alt: "MetaTrader — trading platform partner" },
    { src: "/static/img/partners/partner-4.svg", alt: "Visa — payment processing partner" },
    { src: "/static/img/partners/partner-5.svg", alt: "Mastercard — payment processing partner" },
    { src: "/static/img/partners/partner-6.svg", alt: "PayPal — payment processing partner" },
    { src: "/static/img/partners/partner-7.svg", alt: "Global banking network partner" },
    { src: "/static/img/partners/partner-8.svg", alt: "Financial security compliance partner" },
  ] satisfies Partner[],
} as const;

/* ------------------------------------------------------------- reviews */
export type Review = {
  quote: string;
  initials: string;
  name: string;
  role: string;
  stars: number;
};

export const reviews = {
  eyebrow: "REVIEWS",
  h2: "What Traders Are Saying",
  items: [
    {
      quote:
        "Registration took minutes, fees are transparent, and support actually responds. Smooth, reliable experience — a platform I'm happy to stick with.",
      initials: "OR",
      name: "Oliver Reed",
      role: "Independent trader",
      stars: 5,
    },
    {
      quote:
        "Finally tried crypto trading here — no regrets. Setup was quick, everything explained clearly. Solid choice especially if you're just getting started.",
      initials: "AM",
      name: "Anna Mitchell",
      role: "Crypto enthusiast",
      stars: 5,
    },
    {
      quote:
        "Stable and dependable. Account opening was simple, terms were clear, and the team knows their stuff. Surprisingly comfortable trading experience.",
      initials: "DK",
      name: "Daniel Kim",
      role: "Digital assets operator",
      stars: 5,
    },
    {
      quote:
        "Trading no longer feels overwhelming. Simple signup, clear fees, and support when I need it. As a beginner, that makes all the difference.",
      initials: "LP",
      name: "Laura Price",
      role: "Private investor",
      stars: 5,
    },
  ] satisfies Review[],
} as const;

/* ---------------------------------------------------------------- faq */
export type FaqItem = { question: string; answer: string };

export const faq = {
  eyebrow: "FAQ",
  h2: "Common Questions",
  items: [
    {
      question: "How Do I Get Started?",
      answer:
        "Create an account with your basic details, complete a short verification step, and deposit the minimum of 350 CAD. You'll unlock the full platform — live charts, trading tools, and guided onboarding.",
    },
    {
      question: "Is My Money And Data Safe?",
      answer:
        "We use SSL encryption, two-factor authentication, and secure processing through trusted providers. Your personal data is handled under strict security policies at every level.",
    },
    {
      question: "When Can I Withdraw Profits?",
      answer:
        "Request withdrawals anytime from your dashboard. Processing usually takes 1–3 business days. Applicable fees and timelines are always shown upfront — no surprises.",
    },
    {
      question: "Do I Need Trading Experience?",
      answer:
        "Not at all. Guided onboarding, simple tutorials, and AI-assisted tools help you learn at your own pace. Whether you're new or experienced, support is available 24/7.",
    },
    {
      question: "What Markets Can I Trade?",
      answer:
        "Access cryptocurrencies, forex, global stocks, and commodities from one interface. Real-time data, integrated analytics, and support for both manual and automated strategies.",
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
    { item: "Device Access", detail: "Web, tablet, and mobile — fully responsive" },
    { item: "Signal Accuracy", detail: "Up to 85% on supported AI strategies" },
    { item: "Markets", detail: "Crypto, forex, stocks, commodities" },
    { item: "Onboarding", detail: "Fast account setup with guided verification" },
    { item: "Support", detail: "Professional 24/7 assistance — Contact us" },
  ] satisfies Spec[],
  contact: { label: "Contact us", href: "/contact" },
} as const;

/* --------------------------------------------------------- rating badge */
export const rating = {
  eyebrow: "TRUSTED",
  h3: "Cevsterflax Reviews",
  score: "4.7",
  stars: 5,
  body: "342 reviews · Based on 1,842 ratings",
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
    defaultCode: "+1",
    codes: [
      { code: "+1", flag: "🇨🇦", label: "Canada" },
      { code: "+44", flag: "🇬🇧", label: "United Kingdom" },
      { code: "+61", flag: "🇦🇺", label: "Australia" },
      { code: "+49", flag: "🇩🇪", label: "Germany" },
      { code: "+33", flag: "🇫🇷", label: "France" },
      { code: "+34", flag: "🇪🇸", label: "Spain" },
      { code: "+39", flag: "🇮🇹", label: "Italy" },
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
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "Home", href: "/" },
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
  eyebrow: "Product",
  title: "Digital Analytics Built For Traders",
  subtitle: "One platform. Every market. Tools that keep up with you.",
  features: [
    {
      title: "Real-Time Charts",
      body: "Live price feeds, advanced indicators, and market depth across all supported assets.",
    },
    {
      title: "AI Signal Engine",
      body: "Machine-learning models surface high-probability setups with clear entry and exit context.",
    },
    {
      title: "Automation Suite",
      body: "Configure bots with custom risk parameters — set it and monitor, or trade manually side by side.",
    },
    {
      title: "Risk Controls",
      body: "Stop-loss, take-profit, and position sizing tools integrated into every workflow.",
    },
    {
      title: "Portfolio Tracker",
      body: "Unified view of holdings, P&L, and allocation across crypto and traditional markets.",
    },
    {
      title: "Learning Hub",
      body: "Guided tutorials and market explainers for beginners and intermediate traders alike.",
    },
  ],
  cta: { label: "Try Cevsterflax free", href: "/register" },
} as const;

/* -------------------------------------------------------- offer page */
export const offerPage = {
  eyebrow: "Offer",
  title: "Get Your Portfolio Tracker — Free With Signup",
  subtitle: "Start with 350 CAD. Scale when you're ready.",
  plan: {
    title: "Starter Access",
    points: ["350 CAD minimum deposit", "Full platform", "AI signals", "24/7 support"],
  },
  details: [
    { label: "What's Included", value: "Live charts, multi-market trading, portfolio tracker, guided onboarding" },
    { label: "Funding", value: "Card, bank transfer, PayPal, e-wallets" },
    { label: "Withdrawals", value: "Anytime · 1–3 business days · Fees shown upfront" },
    { label: "Devices", value: "Web, tablet, mobile — no download required" },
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
    body: "Open an account in minutes — no call required.",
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
      question: "Can I Use Automated Trading?",
      answer:
        "Yes. Configure AI-assisted bots with your risk preferences, or trade manually — switch anytime.",
    },
    {
      question: "How Do Withdrawals Work?",
      answer:
        "Request a withdrawal from your dashboard. Processing typically takes 1–3 business days depending on your payment method.",
    },
  ],
  cta: { title: "Still Have Questions?", label: "Contact support", href: "/contact" },
} as const;

/* ----------------------------------------------------- reviews page */
export const reviewsPage = {
  eyebrow: "Reviews",
  title: "Cevsterflax Review 2026: Scam or Legit?",
  subtitle:
    "An in-depth, balanced look at the Cevsterflax trading platform — what it does well, what to watch out for, and who it's best suited to.",
  badges: ["Bank-Grade Security", "24/7 Support", "350 CAD Minimum"],
  overview: {
    heading: "What Is Cevsterflax?",
    body: [
      "Cevsterflax is an AI-powered trading platform for crypto, forex, stocks, and commodities. It brings together real-time analytics, AI-assisted market signals, and automated trading inside a clean, browser-based interface designed to keep things simple.",
      "The platform is built to serve a wide range of traders — from complete beginners who want a guided start, to experienced traders looking for faster analysis and multi-market access from a single account.",
    ],
  },
  trust: {
    heading: "Is Cevsterflax Legitimate?",
    body: [
      "Cevsterflax is built around transparency and security. Your data and funds are protected with SSL encryption and two-factor authentication, and every fee is shown before you confirm a transaction.",
      "The platform publishes its full terms and privacy policy, and professional support is available 24/7. Honest risk disclosure matters here — Cevsterflax does not promise guaranteed profits, because no legitimate platform can.",
    ],
    points: [
      "SSL encryption and two-factor authentication",
      "Transparent fees — no hidden charges",
      "24/7 professional support",
      "Published terms and privacy policy",
    ],
  },
  keyFacts: {
    heading: "Key Facts At A Glance",
    body: "The essentials, summarized — so you can compare without the fluff.",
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
      "Trading carries real risk — you can lose the money you deposit",
      "A 350 CAD minimum deposit is required to access live markets",
      "AI signals and automation do not guarantee profits",
      "Past performance does not guarantee future results",
    ],
  },
  gettingStarted: {
    heading: "Getting Started",
    body: "A guided path from signup to your first trade — no complexity, no guesswork.",
  },
  faq: {
    heading: "Common Questions",
  },
  verdict: {
    heading: "Final Verdict",
    body: [
      "Cevsterflax is a legitimate, well-rounded AI trading platform with a low entry point, solid security, and broad market access. The interface is clean enough for beginners and capable enough for more experienced traders.",
      "That said, this is still trading — and trading means risk. Only invest money you can comfortably afford to lose, start with the minimum deposit, and treat AI signals as a helpful tool rather than a guarantee of profit.",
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
