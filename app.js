/* FieldAI Index — static site (vanilla JS, zero dependencies).
 * Data source: projects/global-ai-directory/seed-tools.md (+ seed-tools.csv, plan.md)
 * Snapshot date: 2026-12-24 (KST). Per-tool price check dates are kept as recorded in the seed.
 */
(function () {
  'use strict';

  var CHECKED = '2026-12-24';
  var CATEGORIES = ['FSM + AI', 'AI Receptionist', 'Hybrid Front Office', 'Messaging & Reviews', 'CRM & Follow-Up'];

  var USE_LABELS = {
    phone: '24/7 AI phone answering',
    fsm: 'FSM + built-in AI',
    hybrid: 'Hybrid human + AI',
    reviews: 'Reviews & reputation',
    multi: 'Multilingual',
    followup: 'CRM & follow-up automation'
  };

  var TRADE_LABELS = {
    general: 'All home-service trades',
    hvac: 'HVAC · Plumbing · Electrical',
    roof: 'Roofing · Pest control',
    adjacent: 'Dental · Vet · Medical · Optometry'
  };

  var AFFILIATE_STATUS = {
    'confirmed': { label: 'Confirmed', tone: 'good' },
    'listed-commission-unpublished': { label: 'Listed · rate unpublished', tone: 'info' },
    'third-party-reported': { label: 'Third-party reported', tone: 'info' },
    'partner-marketplace': { label: 'Marketplace certification', tone: 'info' },
    'ended': { label: 'Ended · official 410', tone: 'muted' },
    'not-found': { label: 'None found', tone: 'muted' }
  };

  var AFFILIATE_DISCLOSURE = 'Disclosure: We may earn a commission if you sign up through our affiliate links, at no extra cost to you.';
  var HAS_AFFILIATE = ['confirmed', 'listed-commission-unpublished', 'third-party-reported'];

  /* ------------------------------------------------------------------ *
   * 18-tool directory dataset: the 17-tool seed (seed-tools.md / .csv)
   * plus GoHighLevel (CRM & Follow-Up, added 2026-12-24).
   * ------------------------------------------------------------------ */
  var TOOLS = [
    {
      no: 1, slug: 'jobber', name: 'Jobber', url: 'https://www.getjobber.com',
      category: 'FSM + AI',
      useCase: 'FSM + AI Receptionist (24/7 call/text booking) + Jobber AI Chat/Copilot',
      pricePublic: true, startPrice: 29,
      startLabel: 'From $29/mo (annual) · $49 monthly',
      unit: 'Per user + add-on (per conversation)',
      priceNote: 'Core 1 user · AI Receptionist add-on $99/mo (100 conversations, then $0.79 each)',
      pricingSummary: 'Core $29/mo annual ($49 monthly, 1 user); Connect $99/mo annual ($139 monthly, 1 user); Grow $149/mo annual ($199 monthly); Plus $399/mo annual ($499 monthly, 5 users); extra user $29/mo; AI Receptionist add-on $99/mo (100 conversations, then $0.79 each; unlimited on Plus)',
      pricingChecked: '2026-12-16',
      pricingSource: 'https://www.getjobber.com/pricing/',
      affiliateStatus: 'confirmed',
      affiliateShort: '20% × first 12 months',
      affiliateSummary: 'Jobber Partner Program: 20% of subscription fees for first 12 months; referred client gets 20% off for first 6 months',
      affiliateSource: 'https://www.getjobber.com/partner-program-terms-conditions/',
      useTags: ['phone', 'fsm'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 2, slug: 'housecall-pro', name: 'Housecall Pro', url: 'https://www.housecallpro.com',
      category: 'FSM + AI',
      useCase: 'FSM + AI Team (CSR AI chat included; CSR AI 24/7 call answering paid add-on, price not published)',
      pricePublic: true, startPrice: 59,
      startLabel: 'From $59/mo (annual) · $79 monthly',
      unit: 'Per user + AI add-on (not published)',
      priceNote: 'Basic 1 user · CSR AI 24/7 call answering = paid add-on, price not published',
      pricingSummary: 'Basic $59/mo annual ($79 monthly, 1 user); Essentials $149/mo annual ($189 monthly, 5 users); Max $299/mo annual ($329 monthly, 8 users, $35/extra user); CSR AI call answering price not published',
      pricingChecked: '2026-10-22',
      pricingSource: 'https://www.housecallpro.com/pricing/',
      affiliateStatus: 'confirmed',
      affiliateShort: 'Up to $320/qualified lead',
      affiliateSummary: 'Affiliate via PartnerStack: up to $320 per qualified lead ($180 per enrollment + $10 per new lead); terms PDF tiers: Tier 1 $50 lead + $100 enrollment (HVAC/plumbing/electrical), Tier 2 $25 + $75, Tier 3 $15 + $50',
      affiliateSource: 'https://www.housecallpro.com/paid-affiliates/ ; https://market.partnerstack.com/page/housecallpro ; https://www.housecallpro.com/wp-content/uploads/2022/12/HCP-Affiliate-Program-Terms-of-Service.pdf',
      useTags: ['phone', 'fsm'], tradeTags: ['general', 'hvac'],
      quoteReason: ''
    },
    {
      no: 3, slug: 'sameday-ai', name: 'Sameday AI', url: 'https://sameday.ai',
      category: 'AI Receptionist',
      useCase: '24/7 AI phone agents booking jobs (ServiceTitan etc.; HVAC, plumbing, roofing, pest control)',
      pricePublic: true, startPrice: 449,
      startLabel: 'From $449/mo',
      unit: 'Per minute (packages)',
      priceNote: 'Launch: 500 min, 3 locations · Scale $789/1,000 min',
      pricingSummary: 'Launch $449/mo (500 min, 3 locations); Scale $789/mo (1,000 min, voice cloning); Enterprise custom',
      pricingChecked: '2026-12-21',
      pricingSource: 'https://sameday.ai/pricing',
      affiliateStatus: 'listed-commission-unpublished',
      affiliateShort: 'Listed · commission unpublished',
      affiliateSummary: 'Partner program including affiliates (commission not stated on site); Partner.io directory lists fixed $1,500 per referred lead after qualifying payment (90-day delay)',
      affiliateSource: 'https://sameday.ai/partners ; https://directory.partner.io/gosameday-com',
      useTags: ['phone'], tradeTags: ['hvac', 'roof'],
      quoteReason: ''
    },
    {
      no: 4, slug: 'goodcall', name: 'Goodcall', url: 'https://www.goodcall.com',
      category: 'AI Receptionist',
      useCase: 'AI phone agent billed per unique customer',
      pricePublic: true, startPrice: 79,
      startLabel: 'From $79/mo',
      unit: 'Per unique customer',
      priceNote: 'Starter: 100 unique customers, then 79¢ · Growth $129/500 · Scale $299/2,000',
      pricingSummary: 'Starter $79/mo (100 unique customers, then 79¢); Growth $129/mo (500, then 26¢); Scale $299/mo (2,000, then 15¢); Enterprise custom',
      pricingChecked: '2026-12-14',
      pricingSource: 'https://www.goodcall.com/pricing',
      affiliateStatus: 'confirmed',
      affiliateShort: '$12/paid referral · 60-day cookie',
      affiliateSummary: 'Goodcall Affiliate Program (Tolt): $12 per paid referral, 60-day cookie; 30-day payout, PayPal/Wise, $100 min (third-party record 2026-07-31)',
      affiliateSource: 'https://goodcallai.tolt.io/ ; https://affiliatedataset.com/programs/goodcall-ai-inc',
      useTags: ['phone'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 5, slug: 'rosie', name: 'Rosie', url: 'https://heyrosie.com',
      category: 'AI Receptionist',
      useCase: 'AI answering service and booking for small businesses',
      pricePublic: true, startPrice: 41,
      startLabel: 'From $49/mo · $41 annual',
      unit: 'Per minute (packages, auto-upgrade)',
      priceNote: 'Professional: 250 min · annual $41/mo (2 months free) · auto-upgrade on overage',
      pricingSummary: 'Professional $49/mo (250 min); Scale $149/mo (1,000 min); Growth $299/mo (2,000 min); Custom $999+/mo; annual = 2 months free ($41/$124/$249 per month); auto-upgrade on overage',
      pricingChecked: '2026-12-18',
      pricingSource: 'https://heyrosie.com/pricing',
      affiliateStatus: 'confirmed',
      affiliateShort: '20% recurring',
      affiliateSummary: '20% recurring commission; referred customer gets 50% off first month',
      affiliateSource: 'https://heyrosie.com/ai-answering-service-affiliate-program',
      useTags: ['phone'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 6, slug: 'smith-ai', name: 'Smith.ai', url: 'https://smith.ai',
      category: 'AI Receptionist',
      useCase: 'AI receptionist + human/hybrid receptionist',
      pricePublic: true, startPrice: 50,
      startLabel: 'From $50/mo',
      unit: 'Per call (packages)',
      priceNote: 'AI Basic: 25 calls · free AI plan removed Nov–Dec 2026 · human from $300/30 calls',
      pricingSummary: 'AI: Basic $50/mo (25 calls), Pro $150 (75), $270 (150), $500 (300), $800 (500); Human: $300 (30 calls), $810 (90), $2,100 (300); free AI plan removed between Nov and Dec 2026',
      pricingChecked: '2026-12-21',
      pricingSource: 'https://smith.ai/pricing/ai-receptionist ; https://voicerates.ai/pricing/smith-ai',
      affiliateStatus: 'confirmed',
      affiliateShort: '10–15% recurring (tiered)',
      affiliateSummary: 'Partner Program: recurring revenue share 10% (Silver, up to $14,999 MRR), 15% (Gold, $15k-29,999), highest (Platinum, $30k+); referral affiliate gets recurring monthly discount',
      affiliateSource: 'https://smith.ai/partners',
      useTags: ['phone', 'hybrid'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 7, slug: 'upfirst', name: 'Upfirst', url: 'https://upfirst.ai',
      category: 'AI Receptionist',
      useCase: 'AI receptionist for small service businesses',
      pricePublic: true, startPrice: 20,
      startLabel: 'From $24.95/mo · $20 annual',
      unit: 'Per call (30 included, then $1.50)',
      priceNote: '30 calls, then $1.50/call · annual $20/mo · 14-day trial',
      pricingSummary: '$24.95/mo (30 calls, then $1.50/call) or $20/mo billed annually; 14-day free trial',
      pricingChecked: '2026-12-09',
      pricingSource: 'https://barkeraitools.com/guides/best-cheap-ai-receptionist-contractors',
      affiliateStatus: 'confirmed',
      affiliateShort: '25% lifetime + $50 bonus',
      affiliateSummary: '25% lifetime commission + $50 bonus after referred customer is active 2 months; paid via Stripe',
      affiliateSource: 'https://upfirst.ai/affiliate-program',
      useTags: ['phone'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 8, slug: 'skipcalls', name: 'SkipCalls', url: 'https://skipcalls.com',
      affiliateUrl: 'https://skipcalls.com/p/head594/home',
      category: 'AI Receptionist',
      useCase: 'AI receptionist booking into Jobber/Google/Outlook/Calendly',
      pricePublic: true, startPrice: 20.83,
      startLabel: 'From $29.99/mo · $249.99/yr',
      unit: 'Per call / per minute (Starter · PRO · Business)',
      priceNote: 'Starter 200 calls · PRO 350 calls · Business 1,000 min + $0.19/min overage · Live demo +1 (888) 884-9511 (no signup)',
      pricingSummary: 'Starter $29.99/mo or $249.99/yr ($20.83/mo eq.) — 1 AI agent, 1 phone number, up to 200 calls/mo (fair usage, any call length); 7-day free trial on monthly billing (annual billed at signup); PRO $49.99/mo or $499.99/yr ($41.66/mo eq.) — 3 AI agents, 3 phone numbers, up to 350 calls/mo (fair usage); 7-day free trial on iOS/Android app only (no web PRO trial); Business $129/mo or $1,290/yr ($107.50/mo eq.) — 10 AI agents, 10 phone numbers, 1,000 min/mo + $0.19/min overage (customer-configurable monthly cap), no free trial; Enterprise custom pricing starting from 1,500 min/mo; Live demo (no signup required): +1 (888) 884-9511',
      pricingChecked: '2026-12-24',
      vendorVerified: 'Verified by vendor · Dec 24, 2026',
      vendorVerifiedNote: 'SkipCalls Team confirmed these plans, trial terms, live demo number and active partner link by email on Dec 24, 2026 (01:57 KST).',
      demoPhone: '+1 (888) 884-9511',
      pricingSource: 'https://skipcalls.com/pricing',
      affiliateStatus: 'confirmed',
      affiliateShort: '$45 flat',
      affiliateSummary: 'Active partner link (Partner ID head594) confirmed by SkipCalls on 2026-12-24 · $45 flat per qualified business (paid after second monthly payment / yearly plan; 3+ callers in 30 days)',
      affiliateSource: 'https://skipcalls.com/affiliates',
      useTags: ['phone'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 9, slug: 'dialzara', name: 'Dialzara', url: 'https://dialzara.com',
      category: 'AI Receptionist',
      useCase: 'AI receptionist and booking (10 languages)',
      pricePublic: true, startPrice: 29,
      startLabel: 'From $29/mo',
      unit: 'Per minute (packages)',
      priceNote: 'Business Lite: 60 min · overage $0.48–$0.35/min · 7-day trial',
      pricingSummary: 'Business Lite $29/mo (60 min); Pro $99 (220 min); Plus $199 (500 min); Elite $349 (1,000 min); overage $0.48-$0.35/min; Done-for-you from $1,500/mo; 7-day trial',
      pricingChecked: '2026-12-18',
      pricingSource: 'https://dialzara.com/pricing ; https://thesdrlist.com/tools/dialzara/',
      affiliateStatus: 'third-party-reported',
      affiliateShort: '20% (third-party reported)',
      affiliateSummary: "20% of eligible sales ('20% lifetime revenue') per third-party disclosure; verify on vendor program page",
      affiliateSource: 'https://theaiagentreport.com/best-ai-receptionist-for-missed-calls/',
      useTags: ['phone', 'multi'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 10, slug: 'reception-ai', name: 'Reception.ai (ElevenLabs)', url: 'https://reception.ai',
      category: 'AI Receptionist',
      useCase: 'AI receptionist (70+ languages, booking, calendar)',
      pricePublic: true, startPrice: 24,
      startLabel: 'From $29/mo · $24 annual',
      unit: 'Per minute (packages)',
      priceNote: 'Basic: 75 min · annual $24/mo · overage $0.40/min · 14-day trial',
      pricingSummary: 'Basic $29/mo (75 min); Plus $79 (275 min); Premium $199 (1,000 min); overage $0.40/$0.32/$0.22/min; annual $24/$66/$166; 14-day trial',
      pricingChecked: '2026-10-05',
      pricingSource: 'https://reception.ai ; https://smb-stack.com/compare/dialzara-vs-reception-ai',
      affiliateStatus: 'not-found',
      affiliateShort: 'None found',
      affiliateSummary: 'No public affiliate program found',
      affiliateSource: '',
      useTags: ['phone', 'multi'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 11, slug: 'my-ai-front-desk', name: 'My AI Front Desk (Frontdesk)', url: 'https://www.myaifrontdesk.com',
      category: 'AI Receptionist',
      useCase: 'AI receptionist + AI workforce (chat, SMS, CRM)',
      pricePublic: true, startPrice: 0,
      startLabel: 'Free tier · paid from $20/mo',
      unit: 'Per seat (voice minutes on top tier)',
      priceNote: 'Free $0 · Basic $20/mo ($16 annual) · Business-in-a-Box $99/mo (200 voice min)',
      pricingSummary: 'Free $0; Basic $20/mo ($16 annual); Business-in-a-Box $99/mo ($79 annual, 200 voice min); Partner/Enterprise custom',
      pricingChecked: '2026-12-24',
      pricingSource: 'https://www.myaifrontdesk.com/pricing',
      affiliateStatus: 'ended',
      affiliateShort: 'Program ended (official 410)',
      affiliateSummary: 'Affiliate program ended — Frontdesk states "The affiliate program has ended. Frontdesk no longer offers an affiliate program." (official affiliate page returned HTTP 410 Gone, checked 2026-12-24) · No affiliate link is used · Third-party "30% lifetime" listings are outdated',
      affiliateSource: 'https://www.myaifrontdesk.com/affiliate',
      plainOfficialLink: true,
      useTags: ['phone'], tradeTags: ['general'],
      quoteReason: ''
    },
    {
      no: 12, slug: 'avoca', name: 'Avoca', url: 'https://www.avoca.ai',
      category: 'Hybrid Front Office',
      useCase: 'AI + human front office for larger home-service shops (ServiceTitan certified)',
      pricePublic: false, startPrice: null,
      startLabel: 'Quote only',
      unit: 'Quote only',
      priceNote: 'No public pricing page',
      pricingSummary: 'Quote only; no public pricing page',
      pricingChecked: '2026-12-14',
      pricingSource: 'https://www.avoca.ai ; https://aireceptionistindex.com/vendors/',
      affiliateStatus: 'not-found',
      affiliateShort: 'None found',
      affiliateSummary: 'No public affiliate program; ServiceTitan Marketplace certified app',
      affiliateSource: '',
      useTags: ['phone', 'hybrid'], tradeTags: ['general'],
      quoteReason: 'Quote only — no public pricing page.'
    },
    {
      no: 13, slug: 'servicetitan', name: 'ServiceTitan', url: 'https://www.servicetitan.com',
      category: 'FSM + AI',
      useCase: 'Enterprise FSM + AI (Contact Center Pro, AI Virtual Agent, Titan Intelligence)',
      pricePublic: false, startPrice: null,
      startLabel: 'Quote only',
      unit: 'Quote only',
      priceNote: 'Enterprise FSM + AI',
      pricingSummary: 'Quote only',
      pricingChecked: '2026-12-23',
      pricingSource: 'https://www.servicetitan.com',
      affiliateStatus: 'partner-marketplace',
      affiliateShort: 'Marketplace certification only',
      affiliateSummary: 'ServiceTitan Marketplace certification program (fees/revenue share per 2026 report); no public cash affiliate program found',
      affiliateSource: 'https://homepros.news/servicetitan-scrapped-its-podium-partnership-each-company-frames-it-differently/',
      useTags: ['fsm', 'phone'], tradeTags: ['general'],
      quoteReason: 'Quote only — enterprise FSM + AI.'
    },
    {
      no: 14, slug: 'podium', name: 'Podium', url: 'https://www.podium.com',
      category: 'Messaging & Reviews',
      useCase: 'Messaging, reviews, payments + AI Employee for local businesses',
      pricePublic: false, startPrice: null,
      startLabel: 'Quote only',
      unit: 'Quote only',
      priceNote: 'Custom quote via sales',
      pricingSummary: 'Quote only (custom quote via sales)',
      pricingChecked: '2026-12-23',
      pricingSource: 'https://www.podium.com/getpricing',
      affiliateStatus: 'confirmed',
      affiliateShort: 'Up to $30/lead · $500 referral',
      affiliateSummary: 'Affiliate page: up to $30 per referred lead; Refer a Business $500 (US/Canada/Australia eligible); partner program via Partner.io',
      affiliateSource: 'https://www.podium.com/affiliate ; https://myresellerlab.com/blog/podium-partner-program',
      useTags: ['reviews'], tradeTags: ['general'],
      quoteReason: 'Quote only — custom quote via sales.'
    },
    {
      no: 15, slug: 'workiz', name: 'Workiz', url: 'https://www.workiz.com',
      category: 'FSM + AI',
      useCase: 'FSM + Genius Answering (AI receptionist) + Genius Phone',
      pricePublic: false, startPrice: null,
      startLabel: 'Not published',
      unit: 'Not published',
      priceNote: 'Last observed Aug 2026: Standard $275/mo, Pro $325/mo + Genius Phone $99 + Genius Answering $99',
      pricingSummary: 'Not public (Request pricing); last observed Aug 2026: Standard $275/mo, Pro $325/mo (1-5 users) + Genius Phone $99 + Genius Answering $99; llms.txt lists $275/$325 (Dec 2026)',
      pricingChecked: '2026-12-05',
      pricingSource: 'https://www.workiz.com/pricing-plans/ ; https://traqfield.com/blog/workiz-pricing-2026 ; https://wrkless.com/blog/workiz-ai-receptionist',
      affiliateStatus: 'not-found',
      affiliateShort: 'None found',
      affiliateSummary: 'No public affiliate program found',
      affiliateSource: '',
      useTags: ['fsm', 'phone'], tradeTags: ['general'],
      quoteReason: 'Pricing not published — last observed Aug 2026: Standard $275/mo, Pro $325/mo + Genius Phone $99 + Genius Answering $99.'
    },
    {
      no: 16, slug: 'nicejob', name: 'NiceJob', url: 'https://nicejob.com',
      category: 'Messaging & Reviews',
      useCase: 'AI review and reputation marketing for service businesses',
      pricePublic: false, startPrice: null,
      startLabel: 'Not verified',
      unit: 'Not verified',
      priceNote: 'Pricing not verified in this pass',
      pricingSummary: 'Pricing not verified in this pass',
      pricingChecked: '',
      pricingSource: '',
      affiliateStatus: 'confirmed',
      affiliateShort: '15–25%',
      affiliateSummary: '15% commission via PartnerStack; up to 25% on partner page',
      affiliateSource: 'https://market.partnerstack.com/page/nicejob ; https://get.nicejob.com/partners',
      useTags: ['reviews'], tradeTags: ['general'],
      quoteReason: 'Pricing not verified in this pass.'
    },
    {
      no: 17, slug: 'weave', name: 'Weave', url: 'https://www.getweave.com',
      category: 'Messaging & Reviews',
      useCase: 'Communications/reception platform (dental, vet, medical, optometry focus)',
      pricePublic: false, startPrice: null,
      startLabel: 'Quote only',
      unit: 'Quote only',
      priceNote: 'Quote only',
      pricingSummary: 'Quote only',
      pricingChecked: '',
      pricingSource: '',
      affiliateStatus: 'confirmed',
      affiliateShort: '$250/demo + up to $750/closed',
      affiliateSummary: '$250 per demo-complete + up to $750 per closed-won deal (PartnerStack)',
      affiliateSource: 'https://market.partnerstack.com/program/weavecommunicationsinc ; https://www.getweave.com/legal/affiliate-partner-agreement/',
      useTags: ['phone'], tradeTags: ['adjacent'],
      quoteReason: 'Quote only — communications platform with a dental/vet/medical focus.'
    },
    {
      no: 18, slug: 'gohighlevel', name: 'GoHighLevel (HighLevel)', url: 'https://www.gohighlevel.com',
      affiliateUrl: 'https://www.gohighlevel.com/?fp_ref=jeonga-c97123',
      category: 'CRM & Follow-Up',
      useCase: 'All-in-one CRM, missed-call text-back, booking calendars and review follow-up for local service businesses (Voice AI / Conversation AI are platform features sold with usage-based charges)',
      pricePublic: true, startPrice: 97,
      startLabel: 'From $97/mo · 14-day trial',
      unit: 'Per platform subscription + usage-based telephony/AI',
      priceNote: 'Starter $97/mo (3 sub-accounts) · Unlimited $297/mo · Founder $497/mo (SaaS mode) · Enterprise custom · phone/SMS/email/AI usage billed on top',
      pricingSummary: 'Starter $97/mo — one business or a few clients, 3 sub-accounts, unlimited contacts and users; Unlimited $297/mo — unlimited sub-accounts, white-label desktop app, basic API access; Founder $497/mo — everything in Unlimited plus SaaS mode with unlimited reselling (the pricing FAQ calls this the Pro plan); Enterprise custom; 14-day free trial on any plan; usage-based charges apply for telephony, SMS, email and AI features; optional AI Employee add-on $50/mo (Growth) or $97/mo (Unlimited) per sub-account',
      pricingChecked: '2026-12-24',
      pricingSource: 'https://www.gohighlevel.com/pricing',
      affiliateStatus: 'confirmed',
      affiliateShort: '40% recurring',
      affiliateSummary: 'HighLevel Affiliate Program (active affiliate link, ref code jeonga-c97123): 40% recurring commissions for direct referrals while the referred customer keeps an active paid subscription; monthly payouts typically on the 15th via Tipalti; 90-day last-click attribution, 45-day qualified status, $50 minimum (official affiliate agreement, checked 2026-12-24)',
      affiliateSource: 'https://www.gohighlevel.com/joinaffiliate ; https://www.gohighlevel.com/affiliate-policy',
      useTags: ['followup', 'reviews'], tradeTags: ['general'],
      quoteReason: ''
    }
  ];

  var BY_SLUG = {};
  TOOLS.forEach(function (t) { BY_SLUG[t.slug] = t; });

  function hasAffiliate(t) { return HAS_AFFILIATE.indexOf(t.affiliateStatus) !== -1; }

  /* Outbound link: the tracked affiliate link where one is active, otherwise the vendor's official URL.
   * rel="sponsored noopener noreferrer" for affiliate/partner links; an ended or plain official link
   * (plainOfficialLink) stays a normal link with no sponsored marking. */
  function outboundUrl(t) { return t.affiliateUrl || t.url; }
  function outboundRel(t) { return t.plainOfficialLink ? 'noopener noreferrer' : 'sponsored noopener noreferrer'; }

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtUsd(n) {
    var rounded = Math.round(n * 100) / 100;
    var isInt = Math.abs(rounded - Math.round(rounded)) < 0.005;
    var body = rounded.toLocaleString('en-US', {
      minimumFractionDigits: isInt ? 0 : 2,
      maximumFractionDigits: isInt ? 0 : 2
    });
    return '$' + body;
  }

  function fmtNum(n) {
    var r = Math.round(n * 10) / 10;
    return String(r);
  }

  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* Split a seed summary on top-level semicolons (keeps "(a; b)" intact). */
  function splitSmart(text) {
    var out = [], cur = '', depth = 0;
    var s = String(text || '');
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === '(') depth++;
      if (ch === ')') depth = Math.max(0, depth - 1);
      if (ch === ';' && depth === 0) {
        if (cur.trim()) out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function splitUrls(s) {
    return String(s || '').split(/\s*;\s*/).filter(function (x) { return !!x; });
  }

  function displayUrl(u) {
    return String(u).replace(/^https?:\/\//, '').replace(/\/$/, '');
  }

  function urlsHtml(s) {
    return splitUrls(s).map(function (u) {
      return '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(displayUrl(u)) + '</a>';
    }).join(' · ');
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (e) {
      return String(url).replace(/^https?:\/\//, '').split('/')[0];
    }
  }

  /* ------------------------------------------------------------------ *
   * Normalized cost engine
   * ctx = { calls, minutes, billing ('monthly'|'annual'), totalMinutes }
   * Returns { excluded:false, cost, plan, breakdown, flags[], est } or
   *         { excluded:true, reason }
   * ------------------------------------------------------------------ */
  var CALC = {
    'jobber': function (c) {
      var annual = c.billing === 'annual';
      var base = annual ? 29 : 49;
      var plus = annual ? 399 : 499;
      var overCalls = Math.max(0, c.calls - 100);
      var overage = Math.round(overCalls * 0.79 * 100) / 100;
      var addonTotal = Math.round((base + 99 + overage) * 100) / 100;

      if (plus <= addonTotal) {
        return {
          cost: plus,
          plan: 'Plus — AI Receptionist unlimited',
          breakdown: 'Plus ' + fmtUsd(plus) + '/mo (' + (annual ? 'annual' : 'monthly') + ') includes unlimited AI Receptionist (5 users)',
          flags: [{ tone: 'info', text: 'Plus includes unlimited AI Receptionist — cheaper than paying overage at this volume' }],
          est: false
        };
      }
      var flags = [{ tone: 'warn', text: 'AI Receptionist is a $99/mo add-on on top of a Jobber plan — not a standalone product' }];
      if (overCalls > 0) {
        flags.push({ tone: 'warn', text: overCalls + ' conversations over 100 × $0.79 = ' + fmtUsd(overage) });
      }
      return {
        cost: addonTotal,
        plan: 'Core + AI Receptionist add-on',
        breakdown: 'Core ' + fmtUsd(base) + ' + AI Receptionist $99' + (overage ? ' + overage ' + fmtUsd(overage) : '') + ' = ' + fmtUsd(addonTotal),
        flags: flags,
        est: false
      };
    },

    'housecall-pro': function () {
      return { excluded: true, reason: 'CSR AI 24/7 call answering is a paid add-on with no published price (base plans from $59/mo annual / $79 monthly).' };
    },

    'sameday-ai': function (c) {
      var m = c.totalMinutes;
      if (m <= 500) {
        return {
          cost: 449,
          plan: 'Launch — 500 min, 3 locations',
          breakdown: '$449/mo includes 500 min & 3 locations',
          flags: [{ tone: 'warn', text: 'Premium floor: $449/mo — the highest per-call cost in the 18-tool sample at this volume' }],
          est: false
        };
      }
      if (m <= 1000) {
        return {
          cost: 789,
          plan: 'Scale — 1,000 min, voice cloning',
          breakdown: '$789/mo includes 1,000 min & voice cloning',
          flags: [],
          est: false
        };
      }
      return { excluded: true, reason: 'Over 1,000 min (' + m + ' min) — Sameday Enterprise is quote only.' };
    },

    'goodcall': function (c) {
      var tiers = [
        { name: 'Starter', price: 79, inc: 100, over: 0.79 },
        { name: 'Growth', price: 129, inc: 500, over: 0.26 },
        { name: 'Scale', price: 299, inc: 2000, over: 0.15 }
      ];
      var best = null;
      tiers.forEach(function (t) {
        var extra = Math.max(0, c.calls - t.inc);
        var cost = Math.round((t.price + extra * t.over) * 100) / 100;
        if (!best || cost < best.cost) {
          best = { name: t.name, price: t.price, inc: t.inc, over: t.over, extra: extra, cost: cost };
        }
      });
      var flags = [{ tone: 'info', text: 'Billed per unique customer — assumes 1 new customer per call; repeat callers are free' }];
      if (best.extra > 0) {
        flags.push({ tone: 'warn', text: best.extra + ' customers over the ' + best.inc + ' included × $' + best.over });
      }
      var bd = best.extra > 0
        ? best.name + ' ' + fmtUsd(best.price) + ' + ' + best.extra + ' × $' + best.over + ' = ' + fmtUsd(best.cost)
        : best.name + ' ' + fmtUsd(best.price) + ' — ' + best.inc + ' unique customers included';
      return { cost: best.cost, plan: best.name + ' — per unique customer', breakdown: bd, flags: flags, est: false };
    },

    'rosie': function (c) {
      var m = c.totalMinutes;
      var annual = c.billing === 'annual';
      var tiers = [
        { name: 'Professional', inc: 250, monthly: 49, annual: 41 },
        { name: 'Scale', inc: 1000, monthly: 149, annual: 124 },
        { name: 'Growth', inc: 2000, monthly: 299, annual: 249 }
      ];
      if (m > 2000) {
        return { excluded: true, reason: 'Above 2,000 min (' + m + ' min) — Rosie Custom starts at $999/mo (quote).' };
      }
      var idx = 0;
      for (var i = 0; i < tiers.length; i++) {
        if (m <= tiers[i].inc) { idx = i; break; }
        idx = i;
      }
      var tier = tiers[idx];
      var cost = annual ? tier.annual : tier.monthly;
      var flags = [];
      if (idx > 0) {
        var prev = tiers[idx - 1];
        flags.push({
          tone: 'warn',
          text: 'Auto-upgrade: ' + prev.name + ' covers only ' + prev.inc + ' min (≈' + Math.floor(prev.inc / c.minutes) + ' calls at ' + c.minutes + ' min) — overage moves you up to ' + tier.name
        });
      }
      return {
        cost: cost,
        plan: tier.name + ' — ' + tier.inc + ' min',
        breakdown: tier.name + ' ' + fmtUsd(cost) + '/mo (' + (annual ? 'annual, 2 months free' : 'monthly') + ') — ' + tier.inc + ' min included' + (idx > 0 ? ' · auto-upgraded on overage' : ''),
        flags: flags,
        est: false
      };
    },

    'smith-ai': function (c) {
      var plans = [
        { price: 50, inc: 25 }, { price: 150, inc: 75 }, { price: 270, inc: 150 },
        { price: 500, inc: 300 }, { price: 800, inc: 500 }
      ];
      var flags = [{ tone: 'info', text: 'Free AI plan was removed between Nov and Dec 2026 — AI now starts at $50/mo (25 calls). Human/hybrid plans from $300/mo.' }];
      var cover = null;
      plans.forEach(function (p) {
        if (p.inc >= c.calls && (!cover || p.price < cover.price)) cover = p;
      });
      var basicOver = Math.round((50 + Math.max(0, c.calls - 25) * 3) * 100) / 100;

      if (c.calls > 500) {
        var cost = Math.round((800 + (c.calls - 500) * 3) * 100) / 100;
        flags.push({ tone: 'warn', text: 'Overage beyond the 500-call plan is not published — estimate uses the Basic-tier ~$3/call' });
        return {
          cost: cost, plan: 'AI 500-call plan + overage (est.)',
          breakdown: '$800 + ' + (c.calls - 500) + ' calls × ~$3 = ' + fmtUsd(cost),
          flags: flags, est: true
        };
      }
      if (cover && basicOver < cover.price) {
        return {
          cost: basicOver, plan: 'AI Basic — 25 calls + overage',
          breakdown: '$50 + ' + (c.calls - 25) + ' extra calls × ~$3 = ' + fmtUsd(basicOver),
          flags: flags, est: c.calls > 25
        };
      }
      if (c.calls > 25) {
        flags.push({ tone: 'warn', text: 'Basic is $50 for 25 calls; 100 calls = $50 + 75 × ~$3 = $275 — the 150-call plan at $270 is $5 cheaper' });
      }
      return {
        cost: cover.price, plan: 'AI ' + cover.inc + '-call plan',
        breakdown: fmtUsd(cover.price) + '/mo — ' + cover.inc + ' calls included',
        flags: flags, est: false
      };
    },

    'upfirst': function (c) {
      var annual = c.billing === 'annual';
      var base = annual ? 20 : 24.95;
      var extra = Math.max(0, c.calls - 30);
      var cost = Math.round((base + extra * 1.5) * 100) / 100;
      var flags = [];
      if (extra > 0) {
        flags.push({ tone: 'warn', text: 'Only 30 calls included — ' + extra + ' × $1.50 = ' + fmtUsd(extra * 1.5) + ' overage' });
      }
      flags.push({ tone: 'info', text: '14-day free trial' });
      if (annual) {
        flags.push({ tone: 'info', text: 'Annual $20/mo — call allowance and $1.50 overage assumed the same as monthly' });
      }
      return {
        cost: cost, plan: 'Flat plan — 30 calls included',
        breakdown: fmtUsd(base) + ' + ' + extra + ' × $1.50 = ' + fmtUsd(cost),
        flags: flags, est: false
      };
    },

    'skipcalls': function (c) {
      var annual = c.billing === 'annual';
      if (c.calls <= 200) {
        var starterCost = annual ? 20.83 : 29.99;
        return {
          cost: starterCost,
          plan: 'Starter — 200 calls/mo',
          breakdown: annual
            ? '$249.99/yr = ' + fmtUsd(starterCost) + '/mo — Starter: 200 calls/mo (fair usage, any call length), 1 AI agent, 1 phone number'
            : '$29.99/mo — Starter: 200 calls/mo (fair usage, any call length), 1 AI agent, 1 phone number',
          flags: [
            { tone: 'info', text: annual ? 'Annual is billed at signup — the 7-day free trial applies to monthly billing only' : '7-day free trial on monthly billing' },
            { tone: 'good', text: 'Verified by vendor · Dec 24, 2026 — SkipCalls Team confirmed the Starter tier by email' }
          ],
          est: false
        };
      }
      if (c.calls <= 350) {
        var proCost = annual ? 41.66 : 49.99;
        return {
          cost: proCost,
          plan: 'PRO — 350 calls/mo',
          breakdown: annual
            ? '$499.99/yr = ' + fmtUsd(proCost) + '/mo — PRO: 350 calls/mo (fair usage), 3 AI agents, 3 phone numbers'
            : '$49.99/mo — PRO: 350 calls/mo (fair usage), 3 AI agents, 3 phone numbers',
          flags: [
            { tone: 'info', text: annual ? 'Annual $499.99/yr = $41.66/mo (vendor monthly-equivalent); trial is app-only on monthly billing' : '7-day free trial in the iOS/Android apps only (no web PRO trial)' },
            { tone: 'good', text: 'Verified by vendor · Dec 24, 2026 — SkipCalls Team confirmed the PRO tier by email' }
          ],
          est: false
        };
      }
      /* Above 350 calls/mo: Business — 1,000 min/mo included, then a published $0.19/min overage
       * (customer-configurable monthly spending cap). */
      var m = c.totalMinutes;
      var baseCost = annual ? 107.5 : 129;
      var extraMin = Math.max(0, m - 1000);
      var overage = Math.round(extraMin * 0.19 * 100) / 100;
      var bizCost = Math.round((baseCost + overage) * 100) / 100;
      var bizFlags = [];
      if (extraMin > 0) {
        bizFlags.push({ tone: 'warn', text: extraMin + ' min over 1,000 included × $0.19/min = ' + fmtUsd(overage) + ' (a customer-set monthly spending cap applies — confirm it covers this)' });
      } else {
        bizFlags.push({ tone: 'info', text: fmtNum(m) + ' talk min at these settings — within the 1,000 min included' });
      }
      if (m >= 1500) {
        bizFlags.push({ tone: 'info', text: 'Enterprise custom pricing starts at 1,500 min/mo — ask SkipCalls for a quote at this volume' });
      }
      bizFlags.push({ tone: 'info', text: annual ? 'Business: 10 AI agents, 10 phone numbers, no free trial · annual $107.50/mo equivalent' : 'Business: 10 AI agents, 10 phone numbers, no free trial' });
      bizFlags.push({ tone: 'good', text: 'Verified by vendor · Dec 24, 2026 — SkipCalls Team confirmed the Business tier by email' });
      return {
        cost: bizCost,
        plan: 'Business — 1,000 min/mo' + (extraMin ? ' + overage' : ''),
        breakdown: (annual ? '$107.50/mo (annual $1,290/yr)' : '$129/mo')
          + (extraMin ? ' + ' + extraMin + ' min × $0.19 = ' + fmtUsd(bizCost) : ' — 1,000 min/mo included'),
        flags: bizFlags,
        est: false
      };
    },

    'dialzara': function (c) {
      var m = c.totalMinutes;
      var tiers = [
        { name: 'Business Lite', price: 29, inc: 60 },
        { name: 'Pro', price: 99, inc: 220 },
        { name: 'Plus', price: 199, inc: 500 },
        { name: 'Elite', price: 349, inc: 1000 }
      ];
      var CEIL = 0.48; /* top of the published $0.48–$0.35/min overage range */
      var best = null;
      tiers.forEach(function (t) {
        var extra = Math.max(0, m - t.inc);
        var cost = Math.round((t.price + extra * CEIL) * 100) / 100;
        if (!best || cost < best.cost) {
          best = { name: t.name, price: t.price, inc: t.inc, extra: extra, cost: cost };
        }
      });
      var flags = [];
      if (best.extra > 0) {
        flags.push({ tone: 'warn', text: 'Estimate: uses the published overage ceiling $0.48/min (range $0.48–$0.35/min) instead of jumping to a bigger tier — confirm the vendor allows it' });
      }
      flags.push({ tone: 'info', text: 'Small buckets: $29 = 60 min (≈' + Math.floor(60 / c.minutes) + ' calls at ' + c.minutes + ' min); next tier $99 = 220 min' });
      return {
        cost: best.cost,
        plan: best.name + (best.extra ? ' + overage (est.)' : ''),
        breakdown: best.extra
          ? best.name + ' ' + fmtUsd(best.price) + ' + ' + best.extra + ' min × $0.48 = ' + fmtUsd(best.cost)
          : best.name + ' ' + fmtUsd(best.price) + ' — ' + best.inc + ' min included',
        flags: flags,
        est: best.extra > 0
      };
    },

    'reception-ai': function (c) {
      var m = c.totalMinutes;
      var annual = c.billing === 'annual';
      var tiers = [
        { name: 'Basic', monthly: 29, annual: 24, inc: 75, over: 0.40 },
        { name: 'Plus', monthly: 79, annual: 66, inc: 275, over: 0.32 },
        { name: 'Premium', monthly: 199, annual: 166, inc: 1000, over: 0.22 }
      ];
      var best = null;
      tiers.forEach(function (t) {
        var extra = Math.max(0, m - t.inc);
        var price = annual ? t.annual : t.monthly;
        var cost = Math.round((price + extra * t.over) * 100) / 100;
        if (!best || cost < best.cost) {
          best = { name: t.name, price: price, inc: t.inc, over: t.over, extra: extra, cost: cost };
        }
      });
      var flags = [];
      if (best.extra > 0) {
        flags.push({ tone: 'warn', text: best.extra + ' min over the ' + best.inc + ' included × $' + best.over.toFixed(2) + '/min = ' + fmtUsd(best.extra * best.over) });
      }
      flags.push({ tone: 'info', text: '14-day trial' });
      if (annual) {
        flags.push({ tone: 'info', text: 'Annual rates $24/$66/$166; overage rates assumed unchanged from monthly' });
      }
      return {
        cost: best.cost,
        plan: best.name + (best.extra ? ' + overage' : ''),
        breakdown: best.extra
          ? fmtUsd(best.price) + ' + ' + best.extra + ' min × $' + best.over.toFixed(2) + ' = ' + fmtUsd(best.cost)
          : fmtUsd(best.price) + '/mo — ' + best.inc + ' min included',
        flags: flags,
        est: false
      };
    },

    'gohighlevel': function () {
      return { excluded: true, reason: 'Platform subscription from $97/mo (Starter) plus usage-based telephony/AI charges — no per-call AI receptionist price is published, so it cannot be normalized per call.' };
    },

    'my-ai-front-desk': function (c) {
      var m = c.totalMinutes;
      if (m > 200) {
        return { excluded: true, reason: 'Business-in-a-Box includes 200 voice min; overage pricing is not published (' + m + ' min needed). Free $0 / Basic $20 tiers exist — voice allowances not stated in our data.' };
      }
      var annual = c.billing === 'annual';
      var cost = annual ? 79 : 99;
      return {
        cost: cost,
        plan: 'Business-in-a-Box — 200 voice min',
        breakdown: fmtUsd(cost) + '/mo (' + (annual ? 'annual' : 'monthly') + ') — 200 voice min included',
        flags: [{ tone: 'info', text: 'Free $0 plan and Basic $20/mo ($16 annual) also exist — voice allowances not stated in our data' }],
        est: false
      };
    }
  };

  function calcTool(slug, ctx) {
    var fn = CALC[slug];
    if (!fn) {
      var t = BY_SLUG[slug];
      return { excluded: true, reason: (t && t.quoteReason) || 'Quote-only — no public pricing to normalize.' };
    }
    var r = fn(ctx);
    if (r && r.excluded) return r;
    var out = { excluded: false };
    for (var k in r) { if (Object.prototype.hasOwnProperty.call(r, k)) out[k] = r[k]; }
    return out;
  }

  function calcAll(calls, minutes, billing) {
    var ctx = { calls: calls, minutes: minutes, billing: billing, totalMinutes: calls * minutes };
    var rows = [], excluded = [];
    TOOLS.forEach(function (t) {
      var r = calcTool(t.slug, ctx);
      if (r.excluded) {
        excluded.push({ slug: t.slug, name: t.name, reason: r.reason });
      } else {
        rows.push({ tool: t, cost: r.cost, plan: r.plan, breakdown: r.breakdown, flags: r.flags || [], est: !!r.est });
      }
    });
    rows.sort(function (a, b) { return a.cost - b.cost; });
    return { rows: rows, excluded: excluded, totalMinutes: ctx.totalMinutes, ctx: ctx };
  }

  /* ------------------------------------------------------------------ *
   * Rendering: calculator
   * ------------------------------------------------------------------ */
  function flagsHtml(flags) {
    if (!flags || !flags.length) return '';
    return '<ul class="flags">' + flags.map(function (f) {
      return '<li class="flag flag-' + esc(f.tone) + '">' + esc(f.text) + '</li>';
    }).join('') + '</ul>';
  }

  function calcRowHtml(r, i, maxCost, calls) {
    var pct = Math.max(2, Math.min(100, Math.round((r.cost / maxCost) * 100)));
    var estPill = r.est ? ' <span class="pill pill-warn">est.</span>' : '';
    return '<li class="calc-row">'
      + '<span class="calc-rank" aria-label="Rank ' + (i + 1) + '">' + (i + 1) + '</span>'
      + '<div class="calc-main">'
      + '  <div class="calc-topline">'
      + '    <button type="button" class="tool-link" data-detail="' + esc(r.tool.slug) + '">' + esc(r.tool.name) + '</button>'
      + '    <span class="calc-plan">' + esc(r.plan) + '</span>' + estPill
      + (r.tool.vendorVerified ? ' <span class="badge badge-vendor">✓ ' + esc(r.tool.vendorVerified) + '</span>' : '')
      + '  </div>'
      + '  <div class="bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>'
      + '  <div class="calc-breakdown">' + esc(r.breakdown || '') + '</div>'
      + flagsHtml(r.flags)
      + '</div>'
      + '<div class="calc-amount">'
      + '  <strong>' + esc(fmtUsd(r.cost)) + '</strong>'
      + '  <span>' + esc(fmtUsd(r.cost / calls)) + ' / call</span>'
      + '</div>'
      + '</li>';
  }

  function readCalcState() {
    var callsEl = document.getElementById('callsRange');
    var minsEl = document.getElementById('minutesRange');
    var annualEl = document.getElementById('billingAnnual');
    var calls = clamp(parseInt(callsEl && callsEl.value, 10) || 100, 10, 5000);
    var minutes = clamp(parseFloat(minsEl && minsEl.value) || 3, 0.5, 60);
    var billing = (annualEl && annualEl.checked) ? 'annual' : 'monthly';
    return { calls: calls, minutes: minutes, billing: billing };
  }

  function renderCalculator() {
    var st = readCalcState();
    var outCalls = document.getElementById('callsOut');
    var outMins = document.getElementById('minutesOut');
    if (outCalls) outCalls.textContent = String(st.calls);
    if (outMins) outMins.textContent = fmtNum(st.minutes);

    var res = calcAll(st.calls, st.minutes, st.billing);

    var usage = document.getElementById('usageOut');
    if (usage) usage.textContent = fmtNum(res.totalMinutes);
    var vol = document.getElementById('resultsVolume');
    if (vol) vol.textContent = String(st.calls);
    var count = document.getElementById('resultsCount');
    if (count) count.textContent = res.rows.length + ' comparable · ' + res.excluded.length + ' not normalizable';

    var maxCost = 1;
    res.rows.forEach(function (r) { if (r.cost > maxCost) maxCost = r.cost; });

    var listEl = document.getElementById('calcResults');
    if (listEl) listEl.innerHTML = res.rows.map(function (r, i) { return calcRowHtml(r, i, maxCost, st.calls); }).join('');

    var exEl = document.getElementById('calcExcluded');
    if (exEl) {
      exEl.innerHTML = res.excluded.map(function (x) {
        return '<li><strong>' + esc(x.name) + '</strong> — ' + esc(x.reason) + '</li>';
      }).join('');
    }

    /* highlight matching preset */
    var presetEls = document.querySelectorAll('[data-preset]');
    for (var i = 0; i < presetEls.length; i++) {
      var p = presetEls[i].getAttribute('data-preset') || '';
      var parts = p.split(',');
      var match = (parseFloat(parts[0]) === st.calls && parseFloat(parts[1]) === st.minutes);
      presetEls[i].setAttribute('aria-pressed', match ? 'true' : 'false');
    }
  }

  function applyPreset(spec) {
    var parts = String(spec || '').split(',');
    var callsEl = document.getElementById('callsRange');
    var minsEl = document.getElementById('minutesRange');
    if (callsEl) callsEl.value = String(parts[0]);
    if (minsEl) minsEl.value = String(parts[1]);
    renderCalculator();
  }

  /* ------------------------------------------------------------------ *
   * Rendering: directory
   * ------------------------------------------------------------------ */
  function getDirState() {
    var el = function (id) { return document.getElementById(id); };
    return {
      q: String((el('searchInput') && el('searchInput').value) || '').trim().toLowerCase(),
      category: (el('filterCategory') && el('filterCategory').value) || 'all',
      pricing: (el('filterPricing') && el('filterPricing').value) || 'all',
      use: (el('filterUse') && el('filterUse').value) || 'all',
      affiliate: !!(el('filterAffiliate') && el('filterAffiliate').checked),
      sort: (el('sortBy') && el('sortBy').value) || 'price-asc'
    };
  }

  function matchesUse(t, useVal) {
    if (!useVal || useVal === 'all') return true;
    var parts = useVal.split(':');
    var kind = parts[0], code = parts[1];
    if (kind === 'use') return t.useTags.indexOf(code) !== -1;
    if (kind === 'trade') {
      if (code === 'adjacent') return t.tradeTags.indexOf('adjacent') !== -1;
      return t.tradeTags.indexOf(code) !== -1 || t.tradeTags.indexOf('general') !== -1;
    }
    return true;
  }

  function filterTools(st) {
    var list = TOOLS.filter(function (t) {
      if (st.category !== 'all' && t.category !== st.category) return false;
      if (st.pricing === 'public' && !t.pricePublic) return false;
      if (st.pricing === 'quote' && t.pricePublic) return false;
      if (st.affiliate && !hasAffiliate(t)) return false;
      if (!matchesUse(t, st.use)) return false;
      if (st.q) {
        var hay = [t.name, t.category, t.useCase, t.pricingSummary, t.affiliateSummary, t.affiliateShort, t.priceNote, t.unit, t.startLabel].join(' ').toLowerCase();
        if (hay.indexOf(st.q) === -1) return false;
      }
      return true;
    });

    function byName(a, b) { return a.name.localeCompare(b.name); }
    function cmpPrice(a, b, asc) {
      var av = a.startPrice, bv = b.startPrice;
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      return asc ? av - bv : bv - av;
    }

    if (st.sort === 'name') {
      list.sort(byName);
    } else if (st.sort === 'price-desc') {
      list.sort(function (a, b) { return cmpPrice(a, b, false) || byName(a, b); });
    } else if (st.sort === 'checked-desc') {
      list.sort(function (a, b) {
        return String(b.pricingChecked || '').localeCompare(String(a.pricingChecked || '')) || byName(a, b);
      });
    } else {
      list.sort(function (a, b) { return cmpPrice(a, b, true) || byName(a, b); });
    }
    return list;
  }

  function useHint(useVal) {
    var map = {
      'use:phone': 'Use case: AI phone answering, booking and after-hours coverage.',
      'use:fsm': 'Use case: field-service management (FSM) suites with AI built in — Jobber, Housecall Pro, ServiceTitan, Workiz.',
      'use:hybrid': 'Use case: tools that pair AI with human receptionists — Smith.ai (hybrid option) and Avoca.',
      'use:reviews': 'Use case: reviews & reputation — Podium, NiceJob and GoHighLevel.',
      'use:multi': 'Use case: multilingual receptionists — Dialzara (10 languages) and Reception.ai (70+ languages).',
      'use:followup': 'Use case: CRM, missed-call text-back and lead follow-up automation — GoHighLevel. (Systeme.io, a funnel and email companion, sits in the Follow-Up & Funnel Stack below the directory and is not part of this calculator.)',
      'trade:hvac': 'Trade: HVAC, plumbing & electrical. General-purpose tools are shown for every home-service trade; Sameday AI and Housecall Pro explicitly name this trade in our source notes.',
      'trade:roof': 'Trade: roofing & pest control. Sameday AI explicitly names both trades; general-purpose tools serve all home-service trades.',
      'trade:adjacent': 'Vertical: dental, vet, medical, optometry — Weave is the only adjacent-vertical tool in the 18-tool sample (not a home-service trade).'
    };
    return map[useVal] || '';
  }

  function dirRowHtml(t) {
    var st = AFFILIATE_STATUS[t.affiliateStatus] || { label: t.affiliateStatus, tone: 'muted' };
    var chips = t.useTags.map(function (u) {
      return '<span class="chip">' + esc(USE_LABELS[u] || u) + '</span>';
    }).join('');
    chips += t.tradeTags.map(function (x) {
      return '<span class="chip chip-trade">' + esc(TRADE_LABELS[x] || x) + '</span>';
    }).join('');
    var priceChecked = t.pricingChecked
      ? '<span class="tiny-date">Price checked: ' + esc(t.pricingChecked) + '</span>'
      : '<span class="tiny-date">Price not verified</span>';
    var priceClass = t.pricePublic ? 'price-main' : 'price-main price-quote';

    return '<tr data-slug="' + esc(t.slug) + '">'
      + '<td data-label="Tool">'
      + '  <button type="button" class="tool-link" data-detail="' + esc(t.slug) + '">' + esc(t.name) + '</button>'
      + '  <div class="tool-meta"><span class="badge badge-verified">✓ Checked: ' + CHECKED + '</span>'
      + (t.vendorVerified ? '<span class="badge badge-vendor">✓ ' + esc(t.vendorVerified) + '</span>' : '')
      + priceChecked + '</div>'
      + '  <a class="ext-link" href="' + esc(outboundUrl(t)) + '" target="_blank" rel="' + outboundRel(t) + '">' + esc(hostOf(t.url)) + ' ↗</a>'
      + (t.affiliateUrl ? ' <span class="aff-tag">Affiliate link</span>' : '')
      + (t.affiliateUrl ? '<div class="aff-disclosure">' + esc(AFFILIATE_DISCLOSURE) + '</div>' : '')
      + '</td>'
      + '<td data-label="Category &amp; fit">'
      + '  <span class="pill pill-cat">' + esc(t.category) + '</span>'
      + '  <div class="chips">' + chips + '</div>'
      + '</td>'
      + '<td data-label="Starting price">'
      + '  <div class="' + priceClass + '">' + esc(t.startLabel) + '</div>'
      + '  <div class="price-unit">' + esc(t.unit) + '</div>'
      + '  <p class="price-note">' + esc(t.priceNote) + '</p>'
      + '</td>'
      + '<td data-label="Affiliate / partner">'
      + '  <span class="pill pill-' + esc(st.tone) + '">' + esc(st.label) + '</span>'
      + '  <div class="aff-sum">' + esc(t.affiliateShort) + '</div>'
      + '</td>'
      + '<td data-label="Actions" class="cell-actions">'
      + '  <button type="button" class="btn btn-sm" data-detail="' + esc(t.slug) + '">Details</button>'
      + '</td>'
      + '</tr>';
  }

  function renderDirectory() {
    var st = getDirState();
    var list = filterTools(st);
    var body = document.getElementById('dirBody');
    if (body) body.innerHTML = list.map(dirRowHtml).join('');
    var table = document.getElementById('dirTable');
    if (table) table.hidden = list.length === 0;
    var empty = document.getElementById('emptyState');
    if (empty) empty.hidden = list.length !== 0;
    var rc = document.getElementById('resultCount');
    if (rc) rc.textContent = 'Showing ' + list.length + ' of ' + TOOLS.length + ' tools';
    var hint = document.getElementById('filterHint');
    if (hint) {
      if (st.use && st.use !== 'all') {
        hint.hidden = false;
        hint.textContent = useHint(st.use);
      } else {
        hint.hidden = true;
        hint.textContent = '';
      }
    }
  }

  function populateCategoryFilter() {
    var sel = document.getElementById('filterCategory');
    if (!sel) return;
    var counts = {};
    TOOLS.forEach(function (t) { counts[t.category] = (counts[t.category] || 0) + 1; });
    var html = '<option value="all">All categories (' + TOOLS.length + ')</option>';
    CATEGORIES.forEach(function (cat) {
      html += '<option value="' + esc(cat) + '">' + esc(cat) + ' (' + (counts[cat] || 0) + ')</option>';
    });
    sel.innerHTML = html;
  }

  function clearDirFilters() {
    var set = function (id, v) { var e = document.getElementById(id); if (e) e.value = v; };
    set('searchInput', '');
    set('filterCategory', 'all');
    set('filterPricing', 'all');
    set('filterUse', 'all');
    set('sortBy', 'price-asc');
    var aff = document.getElementById('filterAffiliate');
    if (aff) aff.checked = false;
    renderDirectory();
  }

  function renderStats() {
    var pub = TOOLS.filter(function (t) { return t.pricePublic; }).length;
    var aff = TOOLS.filter(hasAffiliate).length;
    var setText = function (id, v) { var e = document.getElementById(id); if (e) e.textContent = v; };
    setText('statTools', String(TOOLS.length));
    setText('statPublic', String(pub));
    setText('statAffiliate', String(aff));
    setText('statQuote', String(TOOLS.length - pub));
  }

  /* ------------------------------------------------------------------ *
   * Modal system
   * ------------------------------------------------------------------ */
  var lastFocused = null;

  function openModal(html) {
    var body = document.getElementById('modalBody');
    var overlay = document.getElementById('modalOverlay');
    var box = document.getElementById('modalBox');
    if (!body || !overlay) return;
    body.innerHTML = html;
    overlay.hidden = false;
    if (box) {
      box.scrollTop = 0;
      if (typeof box.focus === 'function') box.focus();
    }
    if (lastFocused === null && document.activeElement) lastFocused = document.activeElement;
  }

  function closeModal() {
    var overlay = document.getElementById('modalOverlay');
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    var body = document.getElementById('modalBody');
    if (body) body.innerHTML = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  }

  function openToolModal(slug) {
    var t = BY_SLUG[slug];
    if (!t) return;
    var st = readCalcState();
    var r = calcTool(slug, { calls: st.calls, minutes: st.minutes, billing: st.billing, totalMinutes: st.calls * st.minutes });
    var aff = AFFILIATE_STATUS[t.affiliateStatus] || { label: t.affiliateStatus, tone: 'muted' };
    var priceBullets = splitSmart(t.pricingSummary).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var affBullets = splitSmart(t.affiliateSummary).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var pricingSrc = urlsHtml(t.pricingSource) || '—';
    var affSrc = urlsHtml(t.affiliateSource) || 'No public program page found';
    var chips = t.useTags.map(function (u) { return '<span class="chip">' + esc(USE_LABELS[u] || u) + '</span>'; }).join('')
      + t.tradeTags.map(function (x) { return '<span class="chip chip-trade">' + esc(TRADE_LABELS[x] || x) + '</span>'; }).join('');

    var snap;
    if (r.excluded) {
      snap = '<p class="snap-line"><strong>Not normalizable</strong> — ' + esc(r.reason) + '</p>';
    } else {
      snap = '<p class="snap-line">' + st.calls + ' calls · ' + st.minutes + ' min · ' + st.billing
        + ' → <strong>' + esc(fmtUsd(r.cost)) + '/mo</strong> — ' + esc(r.plan) + (r.est ? ' <span class="pill pill-warn">est.</span>' : '') + '</p>'
        + flagsHtml(r.flags);
    }

    var html = '<div class="modal-head">'
      + '<p class="eyebrow">Tool dossier · #' + t.no + '</p>'
      + '<h2 id="modalTitle">' + esc(t.name) + '</h2>'
      + '<div class="modal-badges">'
      + '  <span class="pill pill-cat">' + esc(t.category) + '</span>'
      + '  <span class="badge badge-verified">✓ Checked: ' + CHECKED + '</span>'
      + '  <span class="badge badge-plain">Price checked: ' + esc(t.pricingChecked || 'not verified') + '</span>'
      + (t.vendorVerified ? '  <span class="badge badge-vendor">✓ ' + esc(t.vendorVerified) + '</span>' : '')
      + '</div>'
      + '<p class="modal-lede">' + esc(t.useCase) + '</p>'
      + '<div class="chips">' + chips + '</div>'
      + (t.vendorVerified ? '<p class="vendor-note"><strong>✓ ' + esc(t.vendorVerified) + '</strong> — ' + esc(t.vendorVerifiedNote || '') + '</p>' : '')
      + '</div>'
      + '<div class="dossier-grid">'
      + '<section>'
      + '  <h3>Public pricing <span>' + (t.pricePublic ? esc(t.startLabel) : 'quote-only / unpublished') + '</span></h3>'
      + '  <ul class="bullets">' + priceBullets + '</ul>'
      + '  <p class="src">Source: ' + pricingSrc + '</p>'
      + '</section>'
      + '<section>'
      + '  <h3>Affiliate / partner <span class="pill pill-' + esc(aff.tone) + '">' + esc(aff.label) + '</span></h3>'
      + '  <ul class="bullets">' + affBullets + '</ul>'
      + '  <p class="src">Source: ' + affSrc + '</p>'
      + '</section>'
      + '</div>'
      + '<div class="calc-snapshot"><h3>At your current calculator settings</h3>' + snap + '</div>'
      + '<div class="modal-actions">'
      + '  <a class="btn btn-primary" href="' + esc(outboundUrl(t)) + '" target="_blank" rel="' + outboundRel(t) + '">' + esc(t.affiliateUrl ? 'Visit ' + t.name + ' (affiliate link) ↗' : 'Visit official site ↗') + '</a>'
      + '  <button type="button" class="btn" data-report="' + esc(t.slug) + '" data-type="price">Report a price change</button>'
      + '  <button type="button" class="btn" data-report="' + esc(t.slug) + '" data-type="claim">Claim this listing</button>'
      + '</div>'
      + (t.affiliateUrl ? '<p class="aff-disclosure modal-aff-disclosure">' + esc(AFFILIATE_DISCLOSURE) + '</p>' : '');

    openModal(html);
  }

  function openReportModal(slug, type) {
    var sel = slug || '';
    var typeVal = (type === 'claim') ? 'claim' : 'price';
    var options = TOOLS.map(function (t) {
      return '<option value="' + esc(t.slug) + '"' + (t.slug === sel ? ' selected' : '') + '>' + esc(t.name) + '</option>';
    }).join('');

    var html = '<div class="modal-head">'
      + '<p class="eyebrow">Corrections &amp; listings</p>'
      + '<h2 id="modalTitle">Report a price change or claim a listing</h2>'
      + '<p class="modal-lede">Vendors and readers can flag a price change or ask to manage a listing. Preview mode — email submission is coming soon. This form builds a draft preview only — <strong>nothing is submitted, stored, or sent</strong>.</p>'
      + '<span class="demo-tag">Preview mode · draft only</span>'
      + '</div>'
      + '<form id="reportForm" novalidate>'
      + '<div class="form-grid">'
      + '  <label class="form-field">Tool<select id="reportTool">' + options + '</select></label>'
      + '  <label class="form-field">Request type<select id="reportType">'
      + '    <option value="price"' + (typeVal === 'price' ? ' selected' : '') + '>Price change / correction</option>'
      + '    <option value="claim"' + (typeVal === 'claim' ? ' selected' : '') + '>Claim this listing</option>'
      + '    <option value="other">Other correction</option>'
      + '  </select></label>'
      + '  <label class="form-field">Your name<input id="reportName" type="text" autocomplete="name" placeholder="e.g. Jordan Lee"></label>'
      + '  <label class="form-field">Work email <small>Verification follow-up only</small><input id="reportEmail" type="email" autocomplete="email" placeholder="name@company.com"></label>'
      + '  <label class="form-field full">Source URL <small>Link to the page that shows the current price or proof</small><input id="reportSource" type="url" placeholder="https://"></label>'
      + '  <label class="form-field full">What changed?<textarea id="reportDetails" placeholder="e.g. The AI Receptionist add-on is now $129/mo for 100 conversations (was $99/mo). Seen on the pricing page on 2026-12-24."></textarea></label>'
      + '  <div id="reportError" class="form-error" hidden></div>'
      + '</div>'
      + '<div class="modal-actions">'
      + '  <button type="submit" class="btn btn-primary">Generate draft preview</button>'
      + '  <button type="button" class="btn" data-close="1">Close</button>'
      + '</div>'
      + '</form>'
      + '<div id="reportPreviewWrap" hidden></div>';

    openModal(html);
  }

  function handleReportSubmit() {
    var val = function (id) { var e = document.getElementById(id); return e ? String(e.value || '') : ''; };
    var slug = val('reportTool');
    var type = val('reportType') || 'price';
    var name = val('reportName').trim();
    var email = val('reportEmail').trim();
    var source = val('reportSource').trim();
    var details = val('reportDetails').trim();

    var errs = [];
    if (!BY_SLUG[slug]) errs.push('Choose a tool.');
    if (details.length < 10) errs.push('Describe the change in at least 10 characters.');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push('Enter a valid email address, or leave it blank.');
    if (source && !/^https?:\/\//i.test(source)) errs.push('Source URL should start with http:// or https://');

    var errEl = document.getElementById('reportError');
    if (errs.length) {
      if (errEl) { errEl.hidden = false; errEl.textContent = errs.join(' '); }
      return;
    }
    if (errEl) { errEl.hidden = true; errEl.textContent = ''; }

    var t = BY_SLUG[slug];
    var typeLabel = type === 'claim' ? 'Claim listing' : (type === 'other' ? 'Other correction' : 'Price change / correction');
    var lines = [
      'FIELD AI INDEX — SUBMISSION DRAFT (PREVIEW ONLY)',
      '------------------------------------------------------------',
      'Type:        ' + typeLabel,
      'Tool:        ' + t.name + ' — ' + t.url,
      'Current listing: ' + t.startLabel + ' · price checked ' + (t.pricingChecked || 'n/a'),
      'Submitted by: ' + (name || '(name not given)') + (email ? ' <' + email + '>' : ''),
      'Source URL:  ' + (source || '(not given)'),
      '------------------------------------------------------------',
      'What changed:',
      details,
      '------------------------------------------------------------',
      'STATUS: draft only — nothing was sent, stored, or transmitted.',
      'Email submission is coming soon. Until then, this draft stays in your browser tab only.'
    ];

    var wrap = document.getElementById('reportPreviewWrap');
    if (wrap) {
      wrap.hidden = false;
      wrap.innerHTML = '<div class="draft-preview"><h3>Draft preview</h3><pre id="reportPreview"></pre></div>'
        + '<p class="draft-note">Preview mode — this draft stays in your browser tab and is not sent, saved, or transmitted. Email submission is coming soon.</p>';
      var pre = document.getElementById('reportPreview');
      if (pre) pre.textContent = lines.join('\n');
      if (typeof wrap.scrollIntoView === 'function') wrap.scrollIntoView({ block: 'nearest' });
    }
  }

  function openSponsorModal(plan) {
    var planName = plan || 'Founding Sponsor';
    var html = '<div class="modal-head">'
      + '<p class="eyebrow">Vendor application — preview</p>'
      + '<h2 id="modalTitle">' + esc(planName) + ' — application flow</h2>'
      + '<p class="modal-lede">Preview mode — checkout is not connected yet. Below is what the self-serve flow will look like — nothing is charged or sent here.</p>'
      + '<span class="demo-tag">Preview mode · no checkout connected</span>'
      + '</div>'
      + '<ol class="sponsor-steps">'
      + '  <li><strong>1. Submit your tool</strong> — name, URL, public pricing link, and the plan you want.</li>'
      + '  <li><strong>2. Pick a placement</strong> — Free listing, Founding Sponsor ($49/mo, first 10 slots) or Category Sponsor ($199/mo, 1 per category).</li>'
      + '  <li><strong>3. Checkout via Merchant of Record</strong> — when checkout opens, hosted checkout is provided by Paddle or Creem (decided at a later approval gate). Recurring subscription, invoiced by the MoR.</li>'
      + '  <li><strong>4. Human verification (≤48h)</strong> — we confirm your pricing page and enable a vendor-verified badge with a checked date.</li>'
      + '  <li><strong>5. Go live</strong> — listing shows a "Featured" or "Sponsored" label and an end date. Sponsored placements never change price data or calculator totals.</li>'
      + '</ol>'
      + '<div class="calc-snapshot"><h3>Boundary of this preview</h3>'
      + '<p class="snap-line">No payment was requested, collected, or stored. No external account was created. No data left this page.</p></div>'
      + '<div class="modal-actions">'
      + '  <button type="button" class="btn btn-primary" data-close="1">Got it</button>'
      + '  <button type="button" class="btn" data-report="" data-type="price">Report a price change instead</button>'
      + '</div>';
    openModal(html);
  }

  /* ------------------------------------------------------------------ *
   * Trust / legal tabs
   * ------------------------------------------------------------------ */
  function switchTab(name) {
    var btns = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-tab') === name;
      btns[i].setAttribute('aria-selected', on ? 'true' : 'false');
      btns[i].tabIndex = on ? 0 : -1;
    }
    var panels = document.querySelectorAll('.tab-panel');
    for (var j = 0; j < panels.length; j++) {
      panels[j].hidden = panels[j].getAttribute('data-panel') !== name;
    }
  }

  function scrollToTrust() {
    var el = document.getElementById('trust');
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ------------------------------------------------------------------ *
   * Events / init
   * ------------------------------------------------------------------ */
  function bindEvents() {
    var callsRange = document.getElementById('callsRange');
    var minutesRange = document.getElementById('minutesRange');
    if (callsRange) callsRange.addEventListener('input', renderCalculator);
    if (minutesRange) minutesRange.addEventListener('input', renderCalculator);

    ['billingMonthly', 'billingAnnual'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', renderCalculator);
    });

    ['searchInput', 'filterCategory', 'filterPricing', 'filterUse', 'sortBy', 'filterAffiliate'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', renderDirectory);
      el.addEventListener('change', renderDirectory);
    });

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || typeof t.closest !== 'function') return;

      if (t.id === 'modalOverlay') { closeModal(); return; }

      var tabBtn = t.closest('.tab-btn');
      if (tabBtn) { switchTab(tabBtn.getAttribute('data-tab')); return; }

      var tabLink = t.closest('[data-tab-link]');
      if (tabLink) { switchTab(tabLink.getAttribute('data-tab-link')); scrollToTrust(); return; }

      var closeEl = t.closest('[data-close]');
      if (closeEl) { closeModal(); return; }

      var reportEl = t.closest('[data-report]');
      if (reportEl) { openReportModal(reportEl.getAttribute('data-report'), reportEl.getAttribute('data-type')); return; }

      var sponsorEl = t.closest('[data-sponsor]');
      if (sponsorEl) { openSponsorModal(sponsorEl.getAttribute('data-sponsor')); return; }

      var detailEl = t.closest('[data-detail]');
      if (detailEl) { openToolModal(detailEl.getAttribute('data-detail')); return; }

      if (t.id === 'clearFilters' || t.id === 'clearFiltersInline') { clearDirFilters(); return; }

      var preset = t.closest('[data-preset]');
      if (preset) { applyPreset(preset.getAttribute('data-preset')); return; }
    });

    document.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'reportForm') {
        e.preventDefault();
        handleReportSubmit();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  function init() {
    populateCategoryFilter();
    bindEvents();
    renderStats();
    renderCalculator();
    renderDirectory();
    switchTab('methodology');
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  /* Expose a small API for console checks / smoke tests. */
  var API = {
    CHECKED: CHECKED,
    TOOLS: TOOLS,
    calcAll: calcAll,
    calcTool: calcTool,
    filterTools: filterTools,
    splitSmart: splitSmart,
    fmtUsd: fmtUsd,
    hasAffiliate: hasAffiliate,
    dirRowHtml: dirRowHtml,
    calcRowHtml: calcRowHtml,
    init: init
  };
  if (typeof globalThis !== 'undefined') globalThis.FieldAI = API;
})();
