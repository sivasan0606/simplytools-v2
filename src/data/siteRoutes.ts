export type ViewType =
  | 'calculator'
  | 'blog'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'editorial';

export type CalculatorType =
  | 'gst'
  | 'costplus'
  | 'income-tax'
  | 'tds'
  | 'hra'
  | 'runway'
  | 'working-capital'
  | 'razorpay-fee'
  | 'gst-invoice';

export interface CalculatorMeta {
  id: CalculatorType;
  path: string;
  shortName: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  category: 'tax' | 'business';
  formulas: { label: string; equation: string }[];
  highlights: string[];
}

export const SITE_ORIGIN = 'https://simplytools.in';

export const CALCULATOR_META: Record<CalculatorType, CalculatorMeta> = {
  gst: {
    id: 'gst',
    path: '/',
    shortName: 'GST Calculator',
    title: 'GST Calculator Online (CGST, SGST, IGST) – SimplyTools',
    description:
      'Calculate inclusive and exclusive GST in India across 0%, 5%, 12%, 18%, and 28% slabs with instant CGST, SGST, and IGST invoice splits.',
    h1: 'Online Goods & Services Tax (GST) Calculator for India',
    intro:
      'Compute exact Goods and Services Tax liabilities for intra-state (CGST + SGST) and inter-state (IGST) invoices. Switch between GST-exclusive and GST-inclusive modes across standard Indian rate slabs.',
    category: 'tax',
    formulas: [
      { label: 'Add GST (Exclusive)', equation: 'GST Amount = Base Cost × (GST Rate / 100); Total = Base Cost + GST Amount' },
      { label: 'Remove GST (Inclusive)', equation: 'Base Cost = Total Price / (1 + GST Rate / 100); GST Amount = Total Price - Base Cost' },
    ],
    highlights: [
      'Supports 0%, 5%, 12%, 18%, and 28% GST slabs plus custom rates for specialized goods and services.',
      'Splits intra-state tax 50/50 between CGST and SGST, or assigns 100% to IGST for inter-state supplies.',
      'Aligned with Rule 46 of the CGST Rules, 2017 for transparent tax invoice preparation.',
    ],
  },
  costplus: {
    id: 'costplus',
    path: '/calculators/cost-plus',
    shortName: 'Cost-Plus Pricing',
    title: 'Cost-Plus Pricing & Profit Margin Calculator – SimplyTools',
    description:
      'Calculate unit production cost, target markup, gross profit margin, and wholesale volume discount tiers for retail and manufacturing.',
    h1: 'Cost-Plus Pricing & Gross Profit Margin Calculator',
    intro:
      'Combine direct material, direct labor, and allocated fixed overhead per unit to compute sustainable retail selling prices, compare markup against gross margin, and test bulk discount tiers.',
    category: 'business',
    formulas: [
      { label: 'Total Unit Cost', equation: 'Unit Cost = Direct Materials + Direct Labor + Allocated Overhead' },
      { label: 'Selling Price & Margin', equation: 'Selling Price = Unit Cost × (1 + Markup / 100); Gross Margin (%) = (Profit / Selling Price) × 100' },
    ],
    highlights: [
      'Separates cost markup from revenue-based gross profit margin so you never underprice products.',
      'Models quantity-based wholesale price tiers to evaluate bulk order profitability.',
      'Ideal for D2C brands, garment manufacturers, local distributors, and retail stores.',
    ],
  },
  'income-tax': {
    id: 'income-tax',
    path: '/calculators/income-tax',
    shortName: 'Income Tax',
    title: 'Income Tax Calculator FY 2025-26 & 2026-27 – SimplyTools',
    description:
      'Compare Old vs New Tax Regime (Sec 115BAC) liability for FY 2025-26 and FY 2026-27 with ₹75,000 standard deduction and Section 87A rebate.',
    h1: 'Indian Income Tax Calculator: New vs. Old Regime (FY 2025-26 & FY 2026-27)',
    intro:
      'Compare your exact annual tax outflow under the updated New Tax Regime (Section 115BAC with ₹4 Lakh basic exemption and ₹12 Lakh Section 87A rebate) against the Old Tax Regime with Section 80C, 80D, HRA, and home loan deductions.',
    category: 'tax',
    formulas: [
      { label: 'Net Taxable Income', equation: 'Taxable Income = Gross Salary + Other Income - Standard Deduction - Eligible Chapter VI-A Deductions' },
      { label: 'Final Tax Liability', equation: 'Total Tax = (Slab Tax - Section 87A Rebate) × 1.04 (including 4% Health & Education Cess)' },
    ],
    highlights: [
      'Updated for Union Budget FY 2025-26 / FY 2026-27 New Regime slabs (0% up to ₹4L, 5% to ₹8L, 10% to ₹12L, 15% to ₹16L, 20% to ₹20L, 25% to ₹24L, 30% above ₹24L).',
      'Applies ₹75,000 standard deduction in the New Regime and ₹50,000 in the Old Regime for salaried individuals.',
      'Includes Section 87A marginal relief calculations above ₹12 Lakh taxable income under the New Regime.',
    ],
  },
  tds: {
    id: 'tds',
    path: '/calculators/tds',
    shortName: 'TDS (Sec 194J)',
    title: 'TDS Calculator (Sec 194J & 194C) – SimplyTools',
    description:
      'Calculate TDS on professional fees, technical services, and contracts excluding GST as per CBDT Circular No. 23/2017.',
    h1: 'TDS Calculator for Professional & Technical Fees (Section 194J)',
    intro:
      'Determine exact Tax Deducted at Source (TDS) deductions on vendor, freelancer, and consultant invoices while correctly excluding the GST component under CBDT Circular No. 23/2017.',
    category: 'tax',
    formulas: [
      { label: 'TDS on Base Value Only', equation: 'TDS Amount = Base Invoice Value (Excluding GST) × (TDS Rate / 100)' },
      { label: 'Net Vendor Payout', equation: 'Net Payable = (Base Value + GST) - TDS Amount' },
    ],
    highlights: [
      'Differentiates 10% professional fees (CA, legal, medical, architecture) from 2% technical services under Section 194J.',
      'Flags the 20% flat deduction penalty under Section 206AA when a valid PAN is not furnished.',
      'Tracks the statutory annual threshold limits and director remuneration exceptions.',
    ],
  },
  hra: {
    id: 'hra',
    path: '/calculators/hra',
    shortName: 'HRA Exemption',
    title: 'HRA Exemption Calculator (Sec 10(13A)) – SimplyTools',
    description:
      'Calculate your tax-exempt House Rent Allowance under Section 10(13A) and Rule 2A for metro and non-metro cities in India.',
    h1: 'House Rent Allowance (HRA) Exemption Calculator (Section 10(13A))',
    intro:
      'Find out exactly how much of your House Rent Allowance is exempt from Income Tax under the Old Tax Regime by evaluating all three statutory limits defined in Rule 2A of the Income Tax Rules.',
    category: 'tax',
    formulas: [
      { label: 'Rule 2A Statutory Minimum', equation: 'Exempt HRA = Min(Actual HRA Received, Rent Paid - 10% of Basic+DA, 50% Metro or 40% Non-Metro of Basic+DA)' },
      { label: 'Taxable HRA', equation: 'Taxable HRA = Actual HRA Received - Exempt HRA' },
    ],
    highlights: [
      'Evaluates metro classification (Delhi, Mumbai, Kolkata, Chennai at 50%) versus non-metro cities (40%).',
      'Explains landlord PAN reporting requirements above ₹1,00,000 annual rent and Section 194-IB TDS above ₹50,000/month.',
      'Shows clear side-by-side breakdown of all three statutory caps.',
    ],
  },
  runway: {
    id: 'runway',
    path: '/calculators/runway',
    shortName: 'Cash Runway',
    title: 'Startup Cash Runway & Burn Rate Calculator – SimplyTools',
    description:
      'Calculate gross burn, net monthly burn rate, zero-cash date, and survival months for startups and growing businesses.',
    h1: 'Startup Cash Runway & Net Burn Rate Calculator',
    intro:
      'Measure how many months your liquid cash reserves will sustain operations, separate gross burn from net burn, and model the impact of revenue growth or expense reductions on your zero-cash date.',
    category: 'business',
    formulas: [
      { label: 'Monthly Net Burn', equation: 'Net Monthly Burn = Monthly Operating Cash Outflows - Monthly Cash Revenue' },
      { label: 'Cash Runway', equation: 'Runway (Months) = Current Cash Reserves ÷ Monthly Net Burn' },
    ],
    highlights: [
      'Simulates cost cuts, hiring changes, and MRR growth scenarios interactively.',
      'Benchmarks your runway against the standard 18–24 month fundraising safety window.',
      'Supports INR and USD modeling for Indian SaaS and D2C founders.',
    ],
  },
  'working-capital': {
    id: 'working-capital',
    path: '/calculators/working-capital',
    shortName: 'Working Capital Gap',
    title: 'Working Capital Gap & Cash Cycle Calculator – SimplyTools',
    description:
      'Calculate Working Capital Gap, Days Inventory (DIO), Debtor Days (DSO), Creditor Days (DPO), and Cash Conversion Cycle.',
    h1: 'Working Capital Gap & Cash Conversion Cycle (CCC) Calculator',
    intro:
      'Quantify the capital tied up in inventory and unpaid customer invoices versus supplier credit terms. Compute your Cash Conversion Cycle in days to prevent operational liquidity crunches.',
    category: 'business',
    formulas: [
      { label: 'Working Capital Gap', equation: 'Working Capital Gap = (Accounts Receivable + Inventory) - Accounts Payable' },
      { label: 'Cash Conversion Cycle', equation: 'CCC (Days) = DIO + DSO - DPO' },
    ],
    highlights: [
      'Pinpoints whether slow customer collections (DSO) or excess stock (DIO) is draining business cash.',
      'Estimates short-term overdraft or cash credit financing requirements.',
      'Practical for wholesalers, manufacturers, distributors, and D2C e-commerce operators.',
    ],
  },
  'razorpay-fee': {
    id: 'razorpay-fee',
    path: '/calculators/razorpay-fee',
    shortName: 'Gateway Fee Calculator',
    title: 'Payment Gateway Fee & Net Payout Calculator – SimplyTools',
    description:
      'Calculate Razorpay and Indian payment gateway MDR fees, 18% GST on fees, net bank settlement, and reverse fee pass-through.',
    h1: 'Payment Gateway Fee (MDR + 18% GST) & Net Payout Calculator',
    intro:
      'Calculate the exact Merchant Discount Rate (MDR) and mandatory 18% GST deducted on domestic cards, UPI, net banking, and international payments—or reverse-calculate the invoice amount required to settle your exact target net payout.',
    category: 'business',
    formulas: [
      { label: 'Effective Gateway Deduction', equation: 'Total Deduction = (Invoice × MDR%) × 1.18 (includes 18% GST on processing fee)' },
      { label: 'Reverse Target Invoice', equation: 'Billable Amount = Target Net Payout ÷ [1 - (MDR% × 1.18)]' },
    ],
    highlights: [
      'Accounts for 0% UPI/RuPay MDR, 2% domestic card/net banking MDR (2.36% with GST), and 3% international card fees.',
      'Includes reverse calculation to protect fixed project margins on freelance and B2B invoices.',
      'Reminds GST-registered merchants that the 18% GST component on gateway fees is claimable as ITC.',
    ],
  },
  'gst-invoice': {
    id: 'gst-invoice',
    path: '/calculators/gst-invoice',
    shortName: 'GST Invoice Generator',
    title: 'Free GST Tax Invoice Generator (PDF) – SimplyTools',
    description:
      'Create itemized GST-compliant tax invoices with automatic CGST/SGST or IGST calculation, HSN/SAC fields, and instant PDF export.',
    h1: 'Free GST Tax Invoice Generator & PDF Creator',
    intro:
      'Draft clean, itemized GST tax invoices directly in your browser with sequential numbering, supplier and recipient GSTIN fields, HSN/SAC codes, automatic intra-state or inter-state tax splits, and one-click PDF download.',
    category: 'business',
    formulas: [
      { label: 'Line Item Tax', equation: 'Line Tax = (Quantity × Unit Rate) × (GST Rate / 100)' },
      { label: 'Invoice Grand Total', equation: 'Grand Total = Sum(Taxable Line Values) + CGST + SGST (or IGST)' },
    ],
    highlights: [
      '100% browser-based invoice generation with zero account registration or server data storage.',
      'Automatically switches between CGST + SGST and IGST based on supplier and buyer states.',
      'Generates print-ready A4 PDF tax invoices compliant with Rule 46 mandatory disclosures.',
    ],
  },
};

export interface StaticPageMeta {
  view: Exclude<ViewType, 'calculator' | 'blog'>;
  path: string;
  title: string;
  description: string;
  h1: string;
}

export const STATIC_PAGE_META: Record<Exclude<ViewType, 'calculator' | 'blog'>, StaticPageMeta> = {
  about: {
    view: 'about',
    path: '/about',
    title: 'About SimplyTools – Financial Engineering & Mission',
    description:
      'Learn about SimplyTools, our Indian tax and finance editorial desk, statutory verification process, and client-side privacy commitment.',
    h1: 'About SimplyTools',
  },
  contact: {
    view: 'contact',
    path: '/contact',
    title: 'Contact SimplyTools – Support, Corrections & Feedback',
    description:
      'Contact the SimplyTools editorial and engineering desk to report tax rule updates, suggest new calculators, or ask compliance questions.',
    h1: 'Contact & Editorial Support',
  },
  privacy: {
    view: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy – SimplyTools',
    description:
      'Read how SimplyTools protects your data with 100% local browser calculations, transparent cookie disclosures, and DPDP Act compliance.',
    h1: 'Privacy Policy',
  },
  terms: {
    view: 'terms',
    path: '/terms',
    title: 'Terms of Service – SimplyTools',
    description:
      'Review the Terms of Service for using SimplyTools financial calculators, tax estimation utilities, and editorial compliance guides.',
    h1: 'Terms of Service',
  },
  disclaimer: {
    view: 'disclaimer',
    path: '/disclaimer',
    title: 'Financial & Statutory Disclaimer – SimplyTools',
    description:
      'Important financial and tax disclaimer outlining estimation limits, official government portal verification, and partner link disclosures.',
    h1: 'Financial & Tax Disclaimer',
  },
  editorial: {
    view: 'editorial',
    path: '/editorial-policy',
    title: 'Editorial Policy & Fact-Checking Standards – SimplyTools',
    description:
      'How SimplyTools authors, audits, and updates Indian GST, Income Tax, TDS, and business finance guides against official CBDT and CBIC circulars.',
    h1: 'Editorial Policy & Fact-Checking Standards',
  },
};

export function getViewPath(
  view: ViewType,
  calculatorType: CalculatorType = 'gst',
  blogSlug: string | null = null
): string {
  if (view === 'calculator') {
    return CALCULATOR_META[calculatorType]?.path || '/';
  }
  if (view === 'blog') {
    return blogSlug ? `/guides/${blogSlug}` : '/guides';
  }
  return STATIC_PAGE_META[view]?.path || '/';
}

export interface ParsedRoute {
  view: ViewType;
  calculatorType: CalculatorType;
  blogSlug: string | null;
  wasLegacyQuery: boolean;
}

export function parseLocation(pathname: string, search: string): ParsedRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  // 1. Clean path matching
  if (cleanPath === '/guides') {
    return { view: 'blog', calculatorType: 'gst', blogSlug: null, wasLegacyQuery: false };
  }
  if (cleanPath.startsWith('/guides/')) {
    const slug = decodeURIComponent(cleanPath.slice('/guides/'.length));
    return { view: 'blog', calculatorType: 'gst', blogSlug: slug || null, wasLegacyQuery: false };
  }

  for (const meta of Object.values(STATIC_PAGE_META)) {
    if (cleanPath === meta.path) {
      return { view: meta.view, calculatorType: 'gst', blogSlug: null, wasLegacyQuery: false };
    }
  }

  if (cleanPath.startsWith('/calculators/')) {
    for (const calc of Object.values(CALCULATOR_META)) {
      if (cleanPath === calc.path) {
        return { view: 'calculator', calculatorType: calc.id, blogSlug: null, wasLegacyQuery: false };
      }
    }
    if (cleanPath === '/calculators/gst') {
      return { view: 'calculator', calculatorType: 'gst', blogSlug: null, wasLegacyQuery: false };
    }
  }

  // 2. Legacy query parameter compatibility (/?page=... & /?calc=...)
  const pageParam = params.get('page');
  const calcParam = params.get('calc') || params.get('tool');
  const slugParam = params.get('slug');

  if (pageParam) {
    if (pageParam === 'blog') {
      return { view: 'blog', calculatorType: 'gst', blogSlug: slugParam || null, wasLegacyQuery: true };
    }
    if (['about', 'contact', 'privacy', 'terms', 'disclaimer', 'editorial'].includes(pageParam)) {
      return { view: pageParam as ViewType, calculatorType: 'gst', blogSlug: null, wasLegacyQuery: true };
    }
  }

  if (calcParam) {
    const map: Record<string, CalculatorType> = {
      gst: 'gst',
      'gst-calculator': 'gst',
      costplus: 'costplus',
      'cost-plus': 'costplus',
      'costplus-calculator': 'costplus',
      'income-tax': 'income-tax',
      'income-tax-calculator': 'income-tax',
      tds: 'tds',
      'tds-calculator': 'tds',
      hra: 'hra',
      'hra-calculator': 'hra',
      runway: 'runway',
      'runway-calculator': 'runway',
      'working-capital': 'working-capital',
      'working-capital-calculator': 'working-capital',
      'razorpay-fee': 'razorpay-fee',
      'razorpay-fee-calculator': 'razorpay-fee',
      'gst-invoice': 'gst-invoice',
      'gst-invoice-generator': 'gst-invoice',
    };
    const matched = map[calcParam];
    if (matched) {
      return { view: 'calculator', calculatorType: matched, blogSlug: null, wasLegacyQuery: true };
    }
  }

  return { view: 'calculator', calculatorType: 'gst', blogSlug: null, wasLegacyQuery: false };
}
