/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BookOpen, HelpCircle, Percent, FileSpreadsheet, ChevronDown, ChevronUp, Coins, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CalculatorType } from '../data/siteRoutes';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_BY_CALCULATOR: Record<CalculatorType, FaqItem[]> = {
  gst: [
    {
      question: 'What is the exact formula to add or remove GST in India?',
      answer:
        'To add GST to a base amount (exclusive pricing): GST Amount = Original Cost × (GST Rate ÷ 100), and Total Invoice Value = Original Cost + GST Amount. To separate GST from an all-inclusive price: Base Cost = Total Price ÷ [1 + (GST Rate ÷ 100)], and GST Amount = Total Price − Base Cost.',
    },
    {
      question: 'When should I charge CGST + SGST versus IGST?',
      answer:
        'Compare the Location of the Supplier with the Place of Supply (POS). If both fall within the same state or Union Territory (intra-state supply), split the GST rate equally into 50% CGST and 50% SGST/UTGST. If they are in different states, or involve exports/SEZ supplies (inter-state supply), charge 100% under IGST.',
    },
    {
      question: 'Who is legally required to register for GST in India?',
      answer:
        'Businesses crossing ₹40 Lakh aggregate annual turnover exclusively in goods (₹20 Lakh in special category states) or ₹20 Lakh in services (₹10 Lakh in special category states) must obtain GST registration. Mandatory registration regardless of turnover also applies to inter-state goods suppliers, reverse-charge payers, and e-commerce sellers.',
    },
    {
      question: 'What are the standard GST rate slabs in India?',
      answer:
        'India operates five primary Goods and Services Tax rate tiers: 0% (Exempt essentials such as fresh milk and unbranded grains), 5% (household staples, tea, spices, life-saving medicines), 12% (processed foods, standard business-class items, select apparel/footwear), 18% (most professional services, IT, electronics, and capital goods), and 28% (luxury goods, automobiles, and demerit items, occasionally plus Compensation Cess).',
    },
    {
      question: 'What conditions must be satisfied to claim Input Tax Credit (ITC)?',
      answer:
        'Under Section 16(2) and Rule 36(4) of the CGST Rules, you must hold a valid tax invoice or debit note, have received the goods or services, verify that the invoice appears in your auto-drafted monthly Form GSTR-2B, confirm the credit is not blocked under Section 17(5), and file your GSTR-3B return while paying the supplier within 180 days.',
    },
  ],
  costplus: [
    {
      question: 'What is the difference between Cost Markup and Gross Profit Margin?',
      answer:
        'Markup measures profit as a percentage of your landed unit cost, whereas Gross Profit Margin measures profit as a percentage of the final selling price. For example, an item costing ₹1,000 sold at ₹1,500 carries a 50% markup (₹500 ÷ ₹1,000) but a 33.33% gross margin (₹500 ÷ ₹1,500). Always check discounts against Gross Margin, never Markup.',
    },
    {
      question: 'How do I allocate monthly fixed overheads into a single unit cost?',
      answer:
        'Add up all indirect monthly fixed costs—workshop rent, electricity, administrative payroll, insurance, and software—and divide that total by your realistic average monthly unit output. Leaving overhead out of unit cost artificially inflates perceived profitability.',
    },
    {
      question: 'How much additional sales volume is required when offering a bulk discount?',
      answer:
        'Lowering your selling price cuts directly into unit contribution margin. If your product earns a 33.33% gross margin and you grant a 10% wholesale discount, your margin drops to 25.93%—meaning the buyer must order roughly 29% more units simply for you to break even on total rupee profit.',
    },
    {
      question: 'Should GST be included in Cost-Plus markup calculations?',
      answer:
        'For GST-registered businesses eligible for Input Tax Credit, compute Cost-Plus pricing strictly on GST-exclusive input costs and apply the applicable GST rate on top of the resulting selling price. For unregistered or Composition dealers who cannot claim ITC, include paid input GST inside your landed unit cost.',
    },
  ],
  'income-tax': [
    {
      question: 'What are the New Tax Regime slabs for FY 2025-26 and FY 2026-27?',
      answer:
        'Under the revised Section 115BAC New Tax Regime: ₹0–₹4 Lakh is taxed at 0%; ₹4L–₹8L at 5%; ₹8L–₹12L at 10%; ₹12L–₹16L at 15%; ₹16L–₹20L at 20%; ₹20L–₹24L at 25%; and income above ₹24 Lakh at 30%. Salaried taxpayers receive a ₹75,000 standard deduction, and resident individuals with net taxable income up to ₹12 Lakh receive a full Section 87A tax rebate (making gross salary up to ₹12.75 Lakh tax-free).',
    },
    {
      question: 'When is the Old Tax Regime still better than the New Tax Regime?',
      answer:
        'Because the New Tax Regime now provides lower slab rates across ₹4L–₹24L and a ₹12L Section 87A rebate, the Old Tax Regime generally only outperforms when your combined legal deductions (HRA under Section 10(13A), ₹1.5L under 80C, ₹2L Home Loan Interest under 24(b), Section 80D health insurance, and 80CCD(1B)) exceed roughly ₹6.5 Lakh to ₹8 Lakh depending on your income bracket.',
    },
    {
      question: 'How does Marginal Relief work above ₹12 Lakh under the New Tax Regime?',
      answer:
        'If your resident net taxable income slightly exceeds ₹12,00,000 (for example ₹12,20,000), Section 87A marginal relief caps your base income tax so it never exceeds the excess income above ₹12,00,000 (₹20,000 before 4% cess), preventing a steep tax cliff.',
    },
    {
      question: 'Which deductions remain allowed inside the New Tax Regime?',
      answer:
        'Salaried individuals receive the ₹75,000 Standard Deduction under Section 16(ia), employer contributions to Corporate NPS up to 14% of Basic + DA under Section 80CCD(2), and interest on let-out house property under Section 24(b) (against rental income).',
    },
  ],
  tds: [
    {
      question: 'Does TDS apply on the GST component of a vendor invoice?',
      answer:
        'No. Under CBDT Circular No. 23/2017, whenever GST on services is indicated separately on the invoice, Tax Deducted at Source (TDS) must be computed strictly on the base taxable value excluding GST. For example, on a ₹1,00,000 base fee plus ₹18,000 GST, 10% Section 194J TDS is ₹10,000—not ₹11,800.',
    },
    {
      question: 'What is the difference between 10% and 2% TDS under Section 194J?',
      answer:
        'Section 194J(b) levies 10% TDS on specified professional fees (legal, medical, accountancy, architecture, engineering, interior design, advertising, and director remuneration). Section 194J(a) levies a reduced 2% TDS on Fees for Technical Services (FTS), call center operations, and software/film royalties.',
    },
    {
      question: 'What happens if a freelancer or vendor does not provide a valid PAN?',
      answer:
        'Under Section 206AA of the Income Tax Act, failure to furnish a valid Permanent Account Number (PAN) forces the payer to deduct TDS at the higher of the statutory rate or a flat 20% penal rate.',
    },
    {
      question: 'When must deducted TDS be deposited with the government?',
      answer:
        'Monthly TDS deductions must be deposited via Challan ITNS 281 by the 7th of the following month (with March deductions permitted up to 30th April), followed by quarterly Form 26Q filings so credits appear cleanly in the vendor’s Form 26AS and AIS.',
    },
  ],
  hra: [
    {
      question: 'How is tax-exempt HRA calculated under Section 10(13A) and Rule 2A?',
      answer:
        'Under the Old Tax Regime, exempt HRA is the minimum of three amounts: (1) Actual HRA received from your employer, (2) Actual rent paid minus 10% of (Basic Salary + DA), and (3) 50% of (Basic Salary + DA) if residing in Mumbai, Delhi, Kolkata, or Chennai—or 40% for all other Indian cities including Bengaluru, Hyderabad, Pune, and Gurugram.',
    },
    {
      question: 'Can I claim HRA exemption under the New Tax Regime?',
      answer:
        'No. House Rent Allowance exemption under Section 10(13A) is available strictly under the Old Tax Regime. If you opt for the default New Tax Regime (Section 115BAC), your entire HRA component is fully taxable.',
    },
    {
      question: 'When is the landlord’s PAN mandatory, and when does TDS on rent apply?',
      answer:
        'If total annual rent exceeds ₹1,00,000, you must report your landlord’s PAN in Form 12BB to HR. Additionally, if monthly rent exceeds ₹50,000, salaried tenants must deduct 2% TDS under Section 194-IB and deposit it using Form 26QC.',
    },
    {
      question: 'Is paying rent to parents eligible for HRA exemption?',
      answer:
        'Yes, provided your parents legally own the property, you execute a valid rental agreement, transfer rent via banking channels (UPI/NEFT/cheque), and your parents declare the rental income in their own Income Tax Return.',
    },
  ],
  runway: [
    {
      question: 'How is Startup Cash Runway calculated?',
      answer:
        'Cash Runway (Months) = Unrestricted Cash Balance ÷ Monthly Net Burn Rate, where Monthly Net Burn equals Total Monthly Cash Operating Outflows minus Actual Monthly Cash Collections.',
    },
    {
      question: 'Why should founders track Gross Burn and Net Burn separately?',
      answer:
        'Gross Burn measures total monthly cash spending before any revenue offset—showing your downside exposure if a key client churns. Net Burn shows actual monthly cash depletion after collected revenue. Both numbers are closely scrutinized by institutional investors during diligence.',
    },
    {
      question: 'How many months of runway should a startup maintain before fundraising?',
      answer:
        'Closing an institutional seed or Series A round typically requires 5 to 7 months from first investor meeting to wire transfer. Maintaining 18 to 24 months of post-round runway—and initiating the next fundraise with at least 9 to 12 months remaining—avoids distressed valuation discounts.',
    },
  ],
  'working-capital': [
    {
      question: 'What does the Working Capital Gap tell a business owner?',
      answer:
        'Working Capital Gap = (Accounts Receivable + Inventory) − Accounts Payable. It quantifies the exact rupee capital locked up in unsold stock and unpaid customer bills that is not funded by supplier credit and must therefore be financed through owner equity or a bank Cash Credit / Overdraft facility.',
    },
    {
      question: 'How is the Cash Conversion Cycle (CCC) calculated?',
      answer:
        'CCC (Days) = Days Inventory Outstanding (DIO) + Days Sales Outstanding (DSO) − Days Payable Outstanding (DPO). Lowering DIO and DSO accelerates cash back into your bank account and cuts bank interest costs.',
    },
    {
      question: 'How does Section 43B(h) affect Days Payable Outstanding (DPO) in India?',
      answer:
        'Under Section 43B(h) of the Income Tax Act, amounts owed to Udyam-registered Micro and Small manufacturing or service suppliers must be settled within 15 days (no written agreement) or a maximum of 45 days (with written agreement). Overdue balances remaining unpaid past 31st March are disallowed as expenses in that financial year.',
    },
  ],
  'razorpay-fee': [
    {
      question: 'Why is the effective domestic card processing fee 2.36% instead of 2%?',
      answer:
        'Under Indian GST regulations, payment gateways must levy 18% GST on their merchant service fee. On a 2.00% base MDR, 18% GST adds 0.36%, creating a 2.36% total settlement deduction (₹236 on a ₹10,000 card transaction).',
    },
    {
      question: 'Can GST-registered businesses recover the 18% GST charged on gateway fees?',
      answer:
        'Yes. Ensure your 15-digit GSTIN is configured inside your payment gateway dashboard. Download the monthly consolidated GST tax invoice issued by the processor and claim the 18% GST component as Input Tax Credit (ITC) once it populates in your GSTR-2B.',
    },
    {
      question: 'How does the Reverse Pass-Through formula guarantee an exact net payout?',
      answer:
        'Simply adding 2.36% to your target amount leaves a small shortfall because the processor charges its fee on the larger billed amount. The exact gross-up formula is: Billable Invoice = Target Net Payout ÷ [1 − (Base MDR Rate × 1.18)].',
    },
  ],
  'gst-invoice': [
    {
      question: 'What fields are legally mandatory on a B2B GST Tax Invoice under Rule 46?',
      answer:
        'A compliant B2B GST tax invoice must display the supplier’s name, address, and 15-digit GSTIN; recipient’s name, address, and GSTIN; a unique sequential invoice number (maximum 16 characters); issue date; 4-digit or 6-digit HSN/SAC codes; itemized taxable values; separate CGST/SGST or IGST tax splits; Place of Supply state code; and Reverse Charge indicator.',
    },
    {
      question: 'When is E-Invoicing (IRN + Signed QR Code) mandatory in addition to a PDF invoice?',
      answer:
        'If your PAN-based Aggregate Annual Turnover exceeded ₹5 Crore in any financial year since FY 2017-18, generating an Invoice Reference Number (IRN) and Signed QR Code via the Invoice Registration Portal (IRP) is mandatory for all B2B tax invoices, credit/debit notes, and export invoices.',
    },
    {
      question: 'Are my invoice details stored on any server when using this generator?',
      answer:
        'No. SimplyTools executes all invoice formatting, GST math, and PDF rendering 100% locally inside your web browser. None of your client names, GSTINs, or line-item figures are transmitted to external servers.',
    },
  ],
};

interface SnoopingSEOProps {
  type?: CalculatorType;
}

export default function SnoopingSEO({ type = 'gst' }: SnoopingSEOProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaq(0);
  }, [type]);

  const faqData = FAQ_BY_CALCULATOR[type] || FAQ_BY_CALCULATOR.gst;

  const renderFaqAccordion = (title: string, accentText: string) => (
    <div className="border-t border-slate-100 pt-8 mt-8">
      <h3 className="font-display font-bold text-slate-900 text-lg mb-6 flex items-center gap-2">
        <HelpCircle className={accentText} size={20} />
        {title}
      </h3>
      <div className="space-y-3">
        {faqData.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div
              key={index}
              className="border border-slate-200/80 rounded-xl overflow-hidden transition-all duration-200 bg-slate-50/20 hover:bg-slate-50/60"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${type}-${index}`}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-slate-800"
              >
                <span>{item.question}</span>
                {isOpen ? <ChevronUp size={16} className="text-slate-500 shrink-0" /> : <ChevronDown size={16} className="text-slate-500 shrink-0" />}
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-answer-${type}-${index}`}
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                      <p>{item.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (type === 'costplus') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-indigo-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> Pricing Reference Guide
          </span>
          <span className="text-slate-500 text-xs font-mono">Unit Economics & Margin Math</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Cost-Plus Pricing & Gross Margin Calculation Handbook
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Accurate unit costing prevents silent margin erosion in manufacturing, wholesale trading, and D2C retail. Use the conversion matrix and step-by-step formulas below to separate cost markup from revenue-based gross profit margin before quoting bulk orders.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <Percent size={16} className="text-indigo-600" />
              Markup vs. Gross Profit Margin Matrix
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="pb-2">Cost Markup</th>
                    <th className="pb-2">Gross Margin</th>
                    <th className="pb-2">Typical Indian Sectors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 font-bold text-slate-900 font-mono">15%</td>
                    <td className="py-2.5 font-semibold font-mono">13.04%</td>
                    <td className="py-2.5">Grocery, FMCG wholesale, commodity trading</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-indigo-600 font-mono">30%</td>
                    <td className="py-2.5 font-semibold text-indigo-600 font-mono">23.08%</td>
                    <td className="py-2.5">Hardware distribution, electronics, appliances</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-indigo-600 font-mono">50%</td>
                    <td className="py-2.5 font-semibold text-indigo-600 font-mono">33.33%</td>
                    <td className="py-2.5">Standard retail, custom manufacturing, F&B</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-rose-600 font-mono">100%</td>
                    <td className="py-2.5 font-semibold text-rose-600 font-mono">50.00%</td>
                    <td className="py-2.5">Branded apparel, home decor, jewelry, SaaS</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200/60 mt-4 text-xs text-slate-600 leading-relaxed">
              <strong>Key Rule:</strong> A 30% markup yields only a 23.08% gross margin. Offering a 25% discount on that item puts you below cost.
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <FileSpreadsheet size={16} className="text-indigo-600" />
              Core Cost-Plus Equations
            </h3>
            <div className="space-y-4">
              <div className="bg-white p-3.5 rounded-lg border border-slate-200/50">
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 block mb-1">
                  Step 1: Landed Unit Cost
                </span>
                <p className="text-xs text-slate-600 leading-relaxed mb-2">
                  Sum direct materials, direct labor, and allocated fixed overhead per produced unit:
                </p>
                <code className="block bg-slate-900 text-indigo-300 font-mono text-xs p-2.5 rounded text-center">
                  Unit Cost = Materials + Labor + Allocated Overhead
                </code>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-slate-200/50">
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block mb-1">
                  Step 2: Target Selling Price & Margin
                </span>
                <p className="text-xs text-slate-600 leading-relaxed mb-2">
                  Apply your markup rate to unit cost, then verify the realized gross profit margin:
                </p>
                <code className="block bg-slate-900 text-emerald-300 font-mono text-xs p-2.5 rounded text-center">
                  Selling Price = Unit Cost × [1 + (Markup ÷ 100)]
                </code>
              </div>
            </div>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — Cost-Plus Pricing & Margins', 'text-indigo-600')}
      </article>
    );
  }

  if (type === 'tds') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-amber-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> CBDT Compliance Reference
          </span>
          <span className="text-slate-500 text-xs font-mono">Section 194J & Circular 23/2017</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Section 194J TDS Reference: Professional Fees, Technical Services & GST Exclusion
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Businesses paying consultants, software agencies, CAs, lawyers, or independent directors must deduct Tax Deducted at Source (TDS) on the base taxable invoice value—never on the GST component—to stay compliant with Income Tax Act rules.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <Percent size={16} className="text-amber-600" />
              Section 194J Rate & Threshold Summary
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="pb-2">Service Category</th>
                    <th className="pb-2">With PAN</th>
                    <th className="pb-2">No PAN</th>
                    <th className="pb-2">Annual Limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 font-bold text-slate-900">Professional Fees (194J(b))</td>
                    <td className="py-2.5 font-bold text-emerald-700 font-mono">10%</td>
                    <td className="py-2.5 font-mono">20%</td>
                    <td className="py-2.5">₹30,000 / ₹50,000*</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-slate-900">Technical Services (194J(a))</td>
                    <td className="py-2.5 font-bold text-indigo-700 font-mono">2%</td>
                    <td className="py-2.5 font-mono">20%</td>
                    <td className="py-2.5">₹30,000 / ₹50,000*</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-slate-900">Call Center Operations</td>
                    <td className="py-2.5 font-bold text-indigo-700 font-mono">2%</td>
                    <td className="py-2.5 font-mono">20%</td>
                    <td className="py-2.5">₹30,000 / ₹50,000*</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-slate-900">Director Sitting Fees</td>
                    <td className="py-2.5 font-bold text-rose-700 font-mono">10%</td>
                    <td className="py-2.5 font-mono">20%</td>
                    <td className="py-2.5 font-semibold">No Threshold</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500 mt-3">
              *Threshold enhanced from ₹30,000 to ₹50,000 effective FY 2025-26 under Union Budget rationalization.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <FileSpreadsheet size={16} className="text-amber-600" />
              CBDT Circular No. 23/2017 Worked Example
            </h3>
            <div className="bg-white p-4 rounded-lg border border-slate-200/60 space-y-2.5 text-xs text-slate-600">
              <p>
                Suppose a consulting invoice bills <strong>₹50,000</strong> base fee plus <strong>18% GST (₹9,000)</strong> for a gross total of <strong>₹59,000</strong>:
              </p>
              <div className="bg-slate-900 text-slate-200 font-mono text-[11px] p-3 rounded leading-relaxed">
                TDS (10% on Base Only) = ₹50,000 × 10% = ₹5,000<br />
                Gross Invoice Total = ₹50,000 + ₹9,000 = ₹59,000<br />
                Net Payable to Vendor = ₹59,000 − ₹5,000 = ₹54,000
              </div>
              <p className="text-[11px] text-slate-500">
                Always verify GST is listed as a separate line item so TDS is never levied on tax.
              </p>
            </div>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — TDS & GST Compliance', 'text-amber-600')}
      </article>
    );
  }

  if (type === 'income-tax') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-emerald-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> Income Tax Reference
          </span>
          <span className="text-slate-500 text-xs font-mono">FY 2025-26 & FY 2026-27 (Section 115BAC)</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Indian Income Tax Slabs: New Tax Regime vs. Old Tax Regime
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Compare official slab rates under Section 115BAC (New Regime—default) against the Old Regime. Under the updated New Regime slabs, salaried individuals with gross income up to ₹12,75,000 pay zero income tax after the ₹75,000 standard deduction and Section 87A rebate.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <Percent size={16} className="text-emerald-600" />
              New Tax Regime Slabs (FY 2025-26 & FY 2026-27)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="pb-2">Net Taxable Income Slab</th>
                    <th className="pb-2">Tax Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-mono">
                  <tr>
                    <td className="py-2">Up to ₹4,00,000</td>
                    <td className="py-2 text-emerald-600 font-bold">0%</td>
                  </tr>
                  <tr>
                    <td className="py-2">₹4,00,001 to ₹8,00,000</td>
                    <td className="py-2 font-bold text-slate-800">5%</td>
                  </tr>
                  <tr>
                    <td className="py-2">₹8,00,001 to ₹12,00,000</td>
                    <td className="py-2 font-bold text-slate-800">10%</td>
                  </tr>
                  <tr>
                    <td className="py-2">₹12,00,001 to ₹16,00,000</td>
                    <td className="py-2 font-bold text-slate-800">15%</td>
                  </tr>
                  <tr>
                    <td className="py-2">₹16,00,001 to ₹20,00,000</td>
                    <td className="py-2 font-bold text-slate-800">20%</td>
                  </tr>
                  <tr>
                    <td className="py-2">₹20,00,001 to ₹24,00,000</td>
                    <td className="py-2 font-bold text-slate-800">25%</td>
                  </tr>
                  <tr>
                    <td className="py-2">Above ₹24,00,000</td>
                    <td className="py-2 font-bold text-rose-600">30%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500 mt-3">
              Standard Deduction: ₹75,000 (salaried). Section 87A Rebate: 100% tax rebate up to ₹12,00,000 taxable income (plus marginal relief). 4% Health & Education Cess applies on net tax.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <Percent size={16} className="text-indigo-600" />
              Old Tax Regime Slabs (With Chapter VI-A Deductions)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                    <th className="pb-2">Net Taxable Income Slab (Age &lt; 60)</th>
                    <th className="pb-2">Tax Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 font-mono">
                  <tr>
                    <td className="py-2">Up to ₹2,50,000</td>
                    <td className="py-2 text-indigo-600 font-bold">0%</td>
                  </tr>
                  <tr>
                    <td className="py-2">₹2,50,001 to ₹5,00,000</td>
                    <td className="py-2 font-bold text-slate-800">5%</td>
                  </tr>
                  <tr>
                    <td className="py-2">₹5,00,001 to ₹10,00,000</td>
                    <td className="py-2 font-bold text-slate-800">20%</td>
                  </tr>
                  <tr>
                    <td className="py-2">Above ₹10,00,000</td>
                    <td className="py-2 font-bold text-rose-600">30%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500 mt-3">
              Standard Deduction: ₹50,000 (salaried). Allows HRA (Sec 10(13A)), 80C (₹1.5L), 80D health insurance, and Sec 24(b) home loan interest (₹2L). Section 87A Rebate applies up to ₹5,00,000 taxable income.
            </p>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — Old vs. New Tax Regime', 'text-emerald-600')}
      </article>
    );
  }

  if (type === 'hra') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-blue-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> Section 10(13A) Reference
          </span>
          <span className="text-slate-500 text-xs font-mono">Rule 2A Income Tax Rules</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          How HRA Tax Exemption Is Calculated Under Section 10(13A)
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Under the Old Tax Regime, salaried employees paying residential rent can exempt a portion of House Rent Allowance equal to the lowest of three statutory limits specified in Rule 2A.
        </p>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-6 mt-8">
          <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <FileSpreadsheet size={16} className="text-blue-600" />
            The Three Statutory Caps (Lowest Value Wins)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-white p-4 rounded-lg border border-slate-200/60">
              <span className="block font-bold text-blue-600 uppercase text-[10px] tracking-wider mb-1">Limit 1</span>
              <p className="text-slate-800 font-semibold mb-1">Actual HRA Received</p>
              <p className="text-slate-600 text-[11px] leading-relaxed">Total HRA paid by your employer as shown on your monthly salary slip.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200/60">
              <span className="block font-bold text-emerald-600 uppercase text-[10px] tracking-wider mb-1">Limit 2</span>
              <p className="text-slate-800 font-semibold mb-1">Rent Paid Minus 10% of Salary</p>
              <p className="text-slate-600 text-[11px] leading-relaxed">Actual rent paid to the landlord minus 10% of Basic Salary + Dearness Allowance.</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200/60">
              <span className="block font-bold text-indigo-600 uppercase text-[10px] tracking-wider mb-1">Limit 3</span>
              <p className="text-slate-800 font-semibold mb-1">50% Metro / 40% Non-Metro</p>
              <p className="text-slate-600 text-[11px] leading-relaxed">50% of Basic + DA in Mumbai, Delhi, Kolkata, or Chennai; 40% in all other cities.</p>
            </div>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — HRA Exemption Rules', 'text-blue-600')}
      </article>
    );
  }

  if (type === 'runway') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-violet-50 text-violet-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-violet-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> Startup Finance Guide
          </span>
          <span className="text-slate-500 text-xs font-mono">Burn Rate & Zero-Cash Planning</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Startup Cash Runway & Net Burn Rate Reference
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Cash runway measures how many months your unrestricted cash reserves can sustain operations before hitting zero. Always model runway on actual collected cash receipts rather than booked accrual revenue.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-4">
            <h3 className="font-display font-bold text-slate-800 text-base flex items-center gap-2">
              <Percent size={16} className="text-violet-600" />
              Core Runway Equations
            </h3>
            <div className="bg-white p-3.5 rounded-lg border border-slate-200/50">
              <span className="text-[10px] uppercase font-bold tracking-wider text-violet-600 block mb-1">1. Monthly Net Burn</span>
              <code className="block bg-slate-900 text-violet-300 font-mono text-xs p-2.5 rounded text-center">
                Net Burn = Monthly Cash Expenses − Monthly Cash Revenue
              </code>
            </div>
            <div className="bg-white p-3.5 rounded-lg border border-slate-200/50">
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block mb-1">2. Cash Runway (Months)</span>
              <code className="block bg-slate-900 text-emerald-300 font-mono text-xs p-2.5 rounded text-center">
                Runway = Unrestricted Cash Balance ÷ Monthly Net Burn
              </code>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <FileSpreadsheet size={16} className="text-violet-600" />
              Practical Levers to Extend Runway
            </h3>
            <ul className="list-disc pl-5 text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <li><strong>Annual Upfront Plans:</strong> Offer a 15% discount on annual subscriptions to pull non-dilutive working capital forward immediately.</li>
              <li><strong>Separate Statutory Tax Cash:</strong> Hold collected GST and deducted TDS in a separate sub-account so government dues never inflate perceived cash reserves.</li>
              <li><strong>Fundraise Early:</strong> Start investor outreach with at least 9–12 months of remaining runway to retain negotiating leverage.</li>
            </ul>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — Startup Runway & Burn Rate', 'text-violet-600')}
      </article>
    );
  }

  if (type === 'working-capital') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-rose-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> Liquidity Planning
          </span>
          <span className="text-slate-500 text-xs font-mono">Working Capital & Cash Conversion Cycle</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Working Capital Gap, DIO, DSO, DPO & Cash Conversion Cycle Guide
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Profitable trading and manufacturing businesses frequently face cash crunches when stock turnover slows down or customer collections slip past 60 days. Track both your rupee Working Capital Gap and operating cycle days monthly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 space-y-3 text-xs text-slate-600">
            <h3 className="font-display font-bold text-slate-800 text-base flex items-center gap-2">
              <Percent size={16} className="text-rose-600" />
              Cash Conversion Cycle (CCC) Formula
            </h3>
            <p className="leading-relaxed">
              The <strong>Cash Conversion Cycle</strong> measures the net number of days cash remains tied up between paying vendors and collecting customer receipts:
            </p>
            <code className="block bg-slate-900 text-rose-300 font-mono text-xs p-2.5 rounded text-center">
              CCC = DIO (Inventory) + DSO (Receivables) − DPO (Payables)
            </code>
            <p className="text-[11px] bg-white p-3 rounded border border-slate-200/60 leading-relaxed">
              A lower or negative CCC indicates suppliers finance part of your operations organically, minimizing expensive bank CC/OD interest.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <FileSpreadsheet size={16} className="text-rose-600" />
              Operational Benchmarks & Section 43B(h) Note
            </h3>
            <ul className="list-disc pl-5 text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <li><strong>Debtor Days (DSO):</strong> Target 30–45 days; add instant UPI/NEFT payment links and milestone advances on large B2B orders.</li>
              <li><strong>Inventory Days (DIO):</strong> Use ABC classification to keep fast-moving SKUs stocked while clearing 120+ day slow stock.</li>
              <li><strong>Creditor Days (DPO):</strong> Remember Section 43B(h)—Micro and Small Udyam vendors must be paid within 15 days (no written terms) or 45 days maximum (written terms).</li>
            </ul>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — Working Capital & Liquidity', 'text-rose-600')}
      </article>
    );
  }

  if (type === 'razorpay-fee') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-indigo-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> Merchant Settlement Reference
          </span>
          <span className="text-slate-500 text-xs font-mono">MDR & 18% GST Calculations</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Payment Gateway Fees, 18% GST & Net Bank Payout Math
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Online payments in India deduct both the payment processor&apos;s Merchant Discount Rate (MDR) and 18% Goods and Services Tax on that fee before settling funds to your bank account.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-xs text-slate-600 space-y-2.5">
            <h3 className="font-display font-bold text-slate-800 text-base flex items-center gap-2">
              <Percent size={16} className="text-indigo-600" />
              Typical Indian Processor Slabs
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
              <li><strong>Standard UPI & RuPay Debit Cards:</strong> 0% base MDR under government zero-MDR guidelines.</li>
              <li><strong>Domestic Credit Cards, Net Banking & Wallets:</strong> Standard 2.00% MDR (+ 18% GST = 2.36% effective).</li>
              <li><strong>Amex / Corporate / International Cards:</strong> Typically 3.00% MDR (+ 18% GST = 3.54% plus FX spread on foreign currency).</li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-xs text-slate-600 space-y-3">
            <h3 className="font-display font-bold text-slate-800 text-base flex items-center gap-2">
              <CreditCard size={16} className="text-indigo-600" />
              Effective Fee & ITC Recovery
            </h3>
            <code className="block bg-slate-900 text-indigo-300 font-mono text-xs p-2.5 rounded text-center">
              Effective Deduction Rate = Base MDR × 1.18
            </code>
            <p className="text-[11px] bg-white p-3 rounded border border-slate-200/60 leading-relaxed">
              GST-registered merchants can add their GSTIN in the gateway dashboard and claim the 18% GST paid on gateway fees as Input Tax Credit in GSTR-3B once reflected in GSTR-2B.
            </p>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — Payment Gateway Fees & Payouts', 'text-indigo-600')}
      </article>
    );
  }

  if (type === 'gst-invoice') {
    return (
      <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-indigo-200/50 font-semibold font-display uppercase tracking-wider">
            <BookOpen size={12} /> Rule 46 Compliance Guide
          </span>
          <span className="text-slate-500 text-xs font-mono">GST Tax Invoice Formatting</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          GST Tax Invoice Formatting, HSN/SAC & Place of Supply Rules
        </h2>
        <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
          Issuing a clean, Rule 46-compliant GST invoice ensures your corporate clients can reconcile purchases in Form GSTR-2B smoothly and release vendor payouts without compliance holds.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-xs text-slate-600 space-y-2.5">
            <h3 className="font-display font-bold text-slate-800 text-base flex items-center gap-2">
              <Percent size={16} className="text-indigo-600" />
              Intra-State vs. Inter-State Tax Split
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
              <li><strong>Intra-State (Same State):</strong> Split tax 50/50 into CGST and SGST (e.g., 9% CGST + 9% SGST on an 18% service).</li>
              <li><strong>Inter-State (Different States):</strong> Apply the entire tax rate as a single IGST line item (18% IGST).</li>
              <li><strong>Sequential Series:</strong> Keep invoice numbers strictly consecutive and 16 characters or fewer (e.g., `FY26-27/001`).</li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-xs text-slate-600 space-y-2.5">
            <h3 className="font-display font-bold text-slate-800 text-base flex items-center gap-2">
              <Coins size={16} className="text-indigo-600" />
              HSN/SAC & E-Invoice Checkpoints
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
              <li><strong>AATO ≤ ₹5 Crore:</strong> 4-digit HSN/SAC codes mandatory on all B2B tax invoices.</li>
              <li><strong>AATO &gt; ₹5 Crore:</strong> 6-digit HSN/SAC mandatory on both B2B and B2C invoices, plus mandatory IRP e-Invoice IRN generation for B2B supplies.</li>
            </ul>
          </div>
        </div>

        {renderFaqAccordion('Frequently Asked Questions — GST Tax Invoices', 'text-indigo-600')}
      </article>
    );
  }

  // Default: GST Guide
  return (
    <article className="my-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center gap-1 bg-sky-50 text-sky-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full border border-sky-200/50 font-semibold font-display uppercase tracking-wider">
          <BookOpen size={12} /> Statutory Reference Guide
        </span>
        <span className="text-slate-500 text-xs font-mono">CGST Act & Rule 46 Aligned</span>
      </div>

      <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight leading-tight">
        Goods & Services Tax (GST) Calculation Guide & Active Indian Rate Slabs
      </h2>
      <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-3xl">
        Whether you are preparing a retail bill, verifying a supplier tax invoice, or checking reverse GST on an MRP-inclusive price, the reference tables and formulas below explain how Indian CGST, SGST, and IGST splits work in practice.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
          <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <Percent size={16} className="text-indigo-600" />
            Standard GST Slabs in India
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="pb-2">GST Rate</th>
                  <th className="pb-2">Category</th>
                  <th className="pb-2">Common Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2 font-bold text-slate-900 font-mono">0% (Exempt)</td>
                  <td className="py-2">Unprocessed Essentials</td>
                  <td className="py-2">Fresh milk, vegetables, unbranded grains, salt</td>
                </tr>
                <tr>
                  <td className="py-2 font-bold text-indigo-600 font-mono">5%</td>
                  <td className="py-2">Mass Consumption</td>
                  <td className="py-2">Spices, tea, edible oil, life-saving medicines, LPG</td>
                </tr>
                <tr>
                  <td className="py-2 font-bold text-indigo-600 font-mono">12%</td>
                  <td className="py-2">Standard Processed</td>
                  <td className="py-2">Processed foods, select apparel, business-class air travel</td>
                </tr>
                <tr>
                  <td className="py-2 font-bold text-indigo-600 font-mono">18%</td>
                  <td className="py-2">Standard Services & Goods</td>
                  <td className="py-2">IT/consulting services, electronics, software, capital goods</td>
                </tr>
                <tr>
                  <td className="py-2 font-bold text-rose-600 font-mono">28%</td>
                  <td className="py-2">Luxury & Demerit Goods</td>
                  <td className="py-2">Automobiles, cement, air conditioners, tobacco (+ Cess)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200/60 mt-4 text-[11px] text-slate-600 leading-relaxed">
            <strong>Input Tax Credit Note:</strong> Registered regular taxpayers can offset GST paid on eligible business purchases against output tax once reflected in Form GSTR-2B.
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
          <h3 className="font-display font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <FileSpreadsheet size={16} className="text-indigo-600" />
            GST Inclusive vs. Exclusive Formulas
          </h3>
          <div className="space-y-4">
            <div className="bg-white p-3.5 rounded-lg border border-slate-200/50">
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block mb-1">
                Case A: Adding GST (Exclusive Price)
              </span>
              <p className="text-xs text-slate-600 leading-relaxed mb-2">
                Use when you know the pre-tax base value (e.g., ₹10,000 + 18% GST = ₹11,800):
              </p>
              <code className="block bg-slate-900 text-emerald-300 font-mono text-xs p-2.5 rounded text-center">
                GST Amount = Base Cost × (Rate ÷ 100)
              </code>
            </div>

            <div className="bg-white p-3.5 rounded-lg border border-slate-200/50">
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-600 block mb-1">
                Case B: Removing GST (Inclusive MRP)
              </span>
              <p className="text-xs text-slate-600 leading-relaxed mb-2">
                Use when extracting base taxable value from an all-inclusive bill (e.g., ₹11,800 ÷ 1.18 = ₹10,000):
              </p>
              <code className="block bg-slate-900 text-amber-300 font-mono text-xs p-2.5 rounded text-center">
                Base Cost = Total Price ÷ [1 + (Rate ÷ 100)]
              </code>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-indigo-950 text-slate-200 rounded-xl p-5 my-8 relative overflow-hidden">
        <h3 className="font-display font-bold text-white text-base mb-2">
          CGST + SGST vs. IGST Place of Supply Rule
        </h3>
        <p className="text-xs text-indigo-200 max-w-2xl leading-relaxed mb-4">
          Tax head selection depends strictly on comparing the <strong>Location of the Supplier</strong> with the <strong>Place of Supply</strong>:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3.5">
            <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-indigo-500/20 mb-1.5 inline-block">
              Intra-State (Same State)
            </span>
            <h4 className="text-white text-xs font-semibold mb-1">CGST + SGST (50 / 50 Split)</h4>
            <p className="text-[11px] text-slate-200 leading-relaxed">
              A Bengaluru supplier billing a Bengaluru client at 18% GST charges <strong>9% CGST</strong> (Central Government) and <strong>9% SGST</strong> (Karnataka Government).
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3.5">
            <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-emerald-500/20 mb-1.5 inline-block">
              Inter-State (Different States)
            </span>
            <h4 className="text-white text-xs font-semibold mb-1">IGST (100% Integrated)</h4>
            <p className="text-[11px] text-slate-200 leading-relaxed">
              A Mumbai business shipping to a Karnataka buyer at 18% GST charges <strong>18% IGST</strong> under a single unified tax head.
            </p>
          </div>
        </div>
      </div>

      {renderFaqAccordion('Frequently Asked Questions — GST Calculations & Compliance', 'text-indigo-600')}
    </article>
  );
}
