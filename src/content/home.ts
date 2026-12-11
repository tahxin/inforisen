export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blog" },
] as const;

export const hero = {
  tag: "World's #1 SMM PANEL",
  title: "World's Best and Cheapest SMM Panel Services Provider",
  titleLines: [
    { text: "World's Best and" },
    { text: "Cheapest SMM Panel", accent: true },
    { text: "Services Provider" },
  ],
  lines: [
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.",
    "Special Offer: Deposit $100 and get a 5% Bonus instantly.",
  ],
  primaryCta: "Sign In",
  secondaryCta: "Create An Account",
};

export const growth = {
  tag: "Global Leader in SMM",
  title: "#1 Global Growth Platform™",
  lead: "Join us today, and let's take your social media expertise to the next level!",
  body: "We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.",
  cta: "Get In Touch",
};

export const stats = [
  { label: "Total active users", value: "13,485", icon: "users" },
  { label: "Total Services", value: "4,298", icon: "services" },
  { label: "Total Users", value: "13,590", icon: "user" },
  { label: "Total Orders", value: "13,90,199", icon: "orders" },
  { label: "Total completed orders", value: "11,09,869", icon: "completed" },
  { label: "Total Ticket", value: "10,561", icon: "ticket" },
] as const;

export const servicesSection = {
  tag: "SMM Panel Services",
  title: "Our Affordable SMM Panel Services for Your Brand Success",
  description:
    "Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing.",
  cta: "View More Services & Prices",
};

export const serviceTabs = [
  { id: "facebook", label: "Facebook", icon: "/design/facebook-smm-panel-icon.png" },
  { id: "instagram", label: "Instagram", icon: "/design/instagram-smm-panel-icon.png" },
  { id: "youtube", label: "YouTube", icon: "/design/youtube-smm-panel-icon.png" },
  { id: "linkedin", label: "LinkedIn", icon: "/design/linkedin-smm-panel-icon.png" },
  { id: "twitter", label: "X (Twitter)", icon: "/design/x-twitter-smm-panel-icon.png" },
  { id: "tiktok", label: "TikTok", icon: "/design/tiktok-smm-panel-icon.png" },
  { id: "telegram", label: "Telegram", icon: "/design/telegram-smm-panel-icon.png" },
  { id: "spotify", label: "Spotify", icon: "/design/spotify-smm-panel-icon.png" },
  { id: "soundcloud", label: "Sound Cloud", icon: "/design/sound-cloud-smm-panel-icon.png" },
  { id: "threads", label: "Threads", icon: "/design/threads-smm-panel-icon.png" },
  { id: "discord", label: "Discord", icon: "/design/discord-smm-panel-icon.png" },
  { id: "traffic", label: "Traffic", icon: "/design/website-traffic-smm-panel-icon.png" },
  { id: "shopee", label: "Shopee", icon: "/design/shopee-smm-panel-icon.png" },
] as const;

export const servicePanels: Record<string, { title: string; body: string; cta: string }> = {
  facebook: {
    title: "Best SMM Panel for Facebook",
    body: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    cta: "Our Facebook Service",
  },
  instagram: {
    title: "Best SMM Panel for Instagram",
    body: "Use our Instagram SMM panel services to grow followers, likes, views, and story reach with fast delivery and stable quality. Our panel helps creators and brands build social proof and keep engagement moving without overspending.",
    cta: "Our Instagram Service",
  },
  youtube: {
    title: "Best SMM Panel for YouTube",
    body: "Use our YouTube SMM panel to boost subscribers, watch time, views, and live stream engagement. Every service is built for creators and brands that need reliable growth with clear delivery expectations.",
    cta: "Our YouTube Service",
  },
  linkedin: {
    title: "Best SMM Panel for LinkedIn",
    body: "Use our LinkedIn SMM panel to strengthen professional credibility with followers, connections, reactions, and post visibility. Ideal for agencies, founders, and B2B brands growing authority on LinkedIn.",
    cta: "Our LinkedIn Service",
  },
  twitter: {
    title: "Best SMM Panel for X (Twitter)",
    body: "Use our X (Twitter) SMM panel to increase followers, likes, reposts, and impressions. Our services help campaigns gain momentum quickly while keeping delivery simple and affordable.",
    cta: "Our X (Twitter) Service",
  },
  tiktok: {
    title: "Best SMM Panel for TikTok",
    body: "Use our TikTok SMM panel to grow views, followers, likes, and shares with fast-start delivery. Perfect for creators and brands who want to catch trends and build reach at low cost.",
    cta: "Our TikTok Service",
  },
  telegram: {
    title: "Best SMM Panel for Telegram",
    body: "Use our Telegram SMM panel to grow members, post views, and reactions for channels and groups. Build trust and visibility with services designed for communities and campaigns.",
    cta: "Our Telegram Service",
  },
  spotify: {
    title: "Best SMM Panel for Spotify",
    body: "Use our Spotify SMM panel to increase plays, followers, and saves for tracks and artists. A practical way for musicians and labels to improve visibility and social proof.",
    cta: "Our Spotify Service",
  },
  soundcloud: {
    title: "Best SMM Panel for Sound Cloud",
    body: "Use our Sound Cloud SMM panel to grow plays, likes, reposts, and followers. Built for artists who want affordable promotion and steady audience growth.",
    cta: "Our Sound Cloud Service",
  },
  threads: {
    title: "Best SMM Panel for Threads",
    body: "Use our Threads SMM panel to gain followers, likes, and replies as the platform grows. Get early momentum with reliable services managed from one dashboard.",
    cta: "Our Threads Service",
  },
  discord: {
    title: "Best SMM Panel for Discord",
    body: "Use our Discord SMM panel to grow server members and engagement. A simple way to build active-looking communities for brands, projects, and creators.",
    cta: "Our Discord Service",
  },
  traffic: {
    title: "Best SMM Panel for Website Traffic",
    body: "Use our website traffic SMM panel services to drive visits and visibility for campaigns, launches, and landing pages. Affordable packages with fast delivery from one dashboard.",
    cta: "Our Traffic Service",
  },
  shopee: {
    title: "Best SMM Panel for Shopee",
    body: "Use our Shopee SMM panel services to support product visibility and social proof for your store. Simple ordering, competitive pricing, and fast delivery for sellers.",
    cta: "Our Shopee Service",
  },
};

export const howItWorks = {
  tag: "How does SMM Panel Work?",
  title:
    "Want to start placing orders on our panel? \nFollow these easy steps.",
  cta: "Get Started",
  steps: [
    { n: 1, title: "Sign Up", body: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.", action: "Sign Up Now", tone: "light" },
    { n: 2, title: "Add Funds", body: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.", action: "Check Payment Methods", tone: "orange" },
    { n: 3, title: "Browse Our Services", body: "4,562+ services across 12 platforms — find the right service for your campaign.", action: "Check Our Service", tone: "orange" },
    { n: 4, title: "Place Your Order", body: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.", action: "Sign Up Now", tone: "orange" },
    { n: 5, title: "Get Result", body: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.", action: "Sign Up Now", tone: "orange" },
  ],
} as const;

export const paymentMethods = {
  tag: "Payment Methods",
  title:
    "10+ Payment Methods Available \nFor International User and Local Users",
  body: "Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS gateways.",
  cta: "Create An Account",
};

export const featureCards = [
  {
    title: "API Integration",
    body: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    icon: "/design/api-integration-smm-panel.png",
  },
  {
    title: "Mass Order",
    body: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
    icon: "/design/massorder-smm-panel.png",
  },
  {
    title: "Drip Feed System",
    body: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    icon: "/design/order-start-in-1-minute.png",
  },
] as const;

export const advantages = [
  { title: "High-Quality Engagements", body: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.", icon: "/design/high-quality-engagements.png" },
  { title: "Wide Range of Services", body: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.", icon: "/design/wide-range-of-services.png" },
  { title: "User-Friendly Dashboard", body: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance", icon: "/design/user-friendly-dashboard.png" },
  { title: "Cost-Effective SMM Services (From $0.01)", body: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.", icon: "/design/cost-effective-smm-services.png" },
  { title: "10+ methods Payment Systems", body: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.", icon: "/design/ten-methods-payment-system.png" },
  { title: "Orders start in 1 minute", body: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.", icon: "/design/order-start-in-1-minute.png" },
  { title: "Avg response under 5 minutes (24/7 Support)", body: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.", icon: "/design/avg-response-under-5-minutes.png" },
  { title: "Refund Opportunity", body: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.", icon: "/design/refund-opportunity.png" },
  { title: "Country-Specific Services", body: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.", icon: "/design/country-specific-services.png" },
] as const;

export const audience = [
  { title: "Digital Marketing Agencies", body: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins." },
  { title: "E-commerce & Local Businesses", body: "Grow your store's social proof with affordable followers, likes, and reviews across the platforms your customers use. Our panel helps local businesses and online shops build trust and attract more buyers without a big marketing budget." },
  { title: "Influencers & Content Creators", body: "Boost engagement on every post and reach new audiences faster. Whether you need views, followers, or likes, our services help creators build credibility and unlock brand opportunities." },
  { title: "Musicians & Artists", body: "Promote your tracks and music videos with plays, followers, and engagement across Spotify, YouTube, SoundCloud, and more. Get your sound in front of the right audience." },
  { title: "Startups & New Brands", body: "Launch with momentum. Our panel gives new brands the social proof they need to compete from day one, with affordable packages that scale as you grow." },
  { title: "Non-Profits & Event Organisers", body: "Spread your message further and fill your events. Use targeted social growth to reach supporters, donors, and attendees across every major platform." },
] as const;

export const faqItems = [
  { q: "What is an SMM panel?", a: "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing." },
  { q: "Is my account safe? Do you need my password?", a: "Yes, your account is safe. We never ask for your password or sensitive login details. Orders are delivered using only your public profile or post link." },
  { q: "How fast does delivery start?", a: "Most orders start within 1 minute after placement. Each service page shows its expected speed so you know what to expect before ordering." },
  { q: "Do you offer refills?", a: "Yes. Many services include refill guarantees. If a drop occurs within the refill period, we replace it according to the service terms shown on the order page." },
  { q: "Can I get a refund?", a: "If an order fails, is partially delivered, or has a payment issue, you can request a refund. Approved refunds are credited to your panel balance quickly." },
  { q: "What is drip feed delivery?", a: "Drip feed splits a larger order into smaller batches delivered over time. This makes growth look natural and helps avoid sudden spikes." },
  { q: "What is the minimum order?", a: "Minimum orders start from 100 units on most services, and prices start at just $0.01, making it easy to test any service." },
] as const;

export const testimonials = [
  { id: "t1", name: "Emily", role: "Social Media Influencer", quote: "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!" },
  { id: "t2", name: "Zin Min Khant", role: "Business Owner", quote: "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!" },
  { id: "t3", name: "Emily", role: "Social Media Influencer", quote: "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!" },
  { id: "t4", name: "Zin Min Khant", role: "Business Owner", quote: "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!" },
] as const;

export const blogs = [
  { date: "Sunday, 08 Mar 2026", title: "What is SMM Panel? Why SMM Panels are important in 2024?", excerpt: "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...", image: "/design/hero-image.webp" },
  { date: "Sunday, 08 Mar 2026", title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from", excerpt: "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...", image: "/design/smm-panel-services.webp" },
  { date: "Sunday, 08 Mar 2026", title: "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh", excerpt: "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...", image: "/design/mask-group.webp" },
] as const;

export const countries = [
  { title: "Best SMM Panel in the USA", body: "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.", side: "left" },
  { title: "Best SMM Panel in India", body: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.", side: "right" },
  { title: "Best SMM Panel in the UK", body: "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.", side: "right" },
  { title: "Best SMM Panel in Bangladesh", body: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.", side: "left" },
] as const;

export const paymentLogos = {
  payStation: ["visa", "mastercard", "amex", "unionpay", "bkash", "nagad", "rocket", "upay", "okwallet", "tap", "islamic", "cellfin", "mtb", "citytouch", "dmoney", "mcash"],
  eps: ["visa", "mastercard", "amex", "unionpay", "bkash", "nagad", "rocket", "upay", "okwallet", "tap", "islamic", "cellfin", "mtb", "citytouch"],
};

export const footer = {
  blurb: "We are the World's best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.",
  address: "Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh",
  email: "info@dummy.com",
  columns: [
    { title: "Quick Links", links: ["Home", "Services", "Sign Up"] },
    { title: "Help", links: ["API", "Payment Method", "Blog", "Tutorial Video"] },
    { title: "Our Services", links: ["Facebook SMM Panel", "Youtube SMM Channel", "TikTok SMM Channel", "X(Twitter) SMM Channel", "Telegram SMM Channel", "Spotify SMM Channel"] },
    { title: "Service Area", links: ["SMM Panel BD", "SMM Panel UK", "SMM Panel India", "SMM Panel Indonesia", "SMM Panel Thailand", "SMM Panel Pakistan"] },
  ],
  copyright: "(c) Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)",
};
