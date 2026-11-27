/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Mail, Building2, Lock, Scale, FileText, CheckCircle2, ArrowLeft, Send, Sparkles, AlertTriangle, ExternalLink } from 'lucide-react';

interface NavigationProps {
  onNavigateHome: () => void;
  onNavigateToView: (view: string) => void;
}

function HomeBackLink({ onNavigateHome }: { onNavigateHome: () => void }) {
  return (
    <a
      href="/"
      onClick={(e) => {
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
          e.preventDefault();
          onNavigateHome();
        }
      }}
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
    >
      <ArrowLeft size={14} /> Back to Calculators Hub
    </a>
  );
}

// 1. ABOUT US PAGE
export function AboutPage({ onNavigateHome, onNavigateToView }: NavigationProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 font-sans space-y-8">
      <HomeBackLink onNavigateHome={onNavigateHome} />

      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          <Building2 size={14} /> About SimplyTools
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Independent Financial Calculators &amp; Indian Tax Compliance Guides
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
          SimplyTools (simplytools.in) is an independent Indian financial utility and compliance publication built for small business owners, freelancers, salaried taxpayers, and startup founders. Every calculator and statutory guide on this site is maintained against active Government of India tax circulars, Finance Act provisions, and GST Council notifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold">
            <ShieldCheck size={20} />
          </div>
          <h2 className="font-display font-bold text-slate-900 text-base">Statutory Accuracy</h2>
          <p className="text-slate-600 text-xs leading-relaxed">
            Formulas for CGST/SGST/IGST splits, FY 2025-26 &amp; FY 2026-27 Section 115BAC Income Tax slabs, Section 194J TDS exclusions, and Rule 2A HRA caps are cross-checked against official CBDT and CBIC notifications.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-bold">
            <Lock size={20} />
          </div>
          <h2 className="font-display font-bold text-slate-900 text-base">Local Browser Privacy</h2>
          <p className="text-slate-600 text-xs leading-relaxed">
            Every calculation executes client-side inside your browser. Your invoice amounts, salary components, client GSTINs, and burn rates are never uploaded to or logged on remote servers.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center font-bold">
            <Sparkles size={20} />
          </div>
          <h2 className="font-display font-bold text-slate-900 text-base">Transparent &amp; Free Access</h2>
          <p className="text-slate-600 text-xs leading-relaxed">
            All nine calculators and eighteen practical compliance guides are openly accessible without paywalls or mandatory account signups.
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6">
        <h2 className="text-2xl font-display font-bold text-slate-900">How We Maintain Formulas &amp; Content</h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          Indian direct and indirect tax rules evolve every financial year through the Union Budget, GST Council meetings, and CBDT/CBIC circulars. Our engineering and editorial desks follow a structured review cycle:
        </p>

        <div className="space-y-4 text-xs sm:text-sm text-slate-700">
          <div className="flex gap-3 items-start bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <CheckCircle2 size={18} className="text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">Union Budget &amp; Finance Act Audits:</span>
              Following each annual Union Budget, our Income Tax, TDS, and HRA engines are audited and updated—including the ₹4 Lakh basic exemption, ₹12 Lakh Section 87A rebate with marginal relief, and ₹75,000 standard deduction under Section 115BAC.
            </div>
          </div>

          <div className="flex gap-3 items-start bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <CheckCircle2 size={18} className="text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">GST &amp; CBDT Circular Verification:</span>
              Invoice templates and TDS calculations adhere directly to Rule 46 of CGST Rules 2017, Rule 36(4) GSTR-2B matching, and CBDT Circular No. 23/2017 (excluding GST from TDS base values).
            </div>
          </div>

          <div className="flex gap-3 items-start bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <CheckCircle2 size={18} className="text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">Worked Examples Over Generic Summaries:</span>
              Every editorial guide in our Resource Hub includes realistic Indian rupee case studies, exact statutory section citations, and common compliance pitfalls.
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
          <span className="text-xs text-slate-600 font-medium">Spotted a recent circular update or have a question?</span>
          <a
            href="/contact"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                e.preventDefault();
                onNavigateToView('contact');
              }
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all shadow-xs"
          >
            Contact Editorial &amp; Support Desk
          </a>
        </div>
      </div>
    </div>
  );
}

// 2. CONTACT US PAGE
export function ContactPage({ onNavigateHome }: NavigationProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto py-8 font-sans space-y-8">
      <HomeBackLink onNavigateHome={onNavigateHome} />

      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            <Mail size={14} /> Contact &amp; Editorial Support
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            Get in Touch with SimplyTools
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
            Report a statutory tax update, suggest a new calculator, or request an editorial correction. You can email our editorial desk directly at{' '}
            <a href="mailto:sivasan0606@gmail.com" className="text-indigo-600 font-semibold underline">
              sivasan0606@gmail.com
            </a>{' '}
            or use the inquiry form below.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
            <CheckCircle2 size={36} className="text-emerald-600 mx-auto" />
            <h2 className="font-display font-bold text-emerald-950 text-base">Message Draft Prepared</h2>
            <p className="text-emerald-800 text-xs max-w-md mx-auto leading-relaxed">
              To ensure direct delivery without server-side form storage, click below to open your email client addressed to our support desk, or email <strong>sivasan0606@gmail.com</strong> directly.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <a
                href={`mailto:sivasan0606@gmail.com?subject=${encodeURIComponent(form.subject || 'SimplyTools Inquiry')}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-1.5"
              >
                <Mail size={14} /> Send via Email Client
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', email: '', subject: '', message: '' });
                }}
                className="text-xs text-emerald-800 font-bold underline px-3 py-2"
              >
                Reset Form
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1.5 uppercase text-[10px] tracking-wider">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1.5 uppercase text-[10px] tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="rahul@example.com"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1.5 uppercase text-[10px] tracking-wider">Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={e => setForm({ ...form, subject: e.target.value })}
                placeholder="e.g. Calculator feedback, statutory correction, or feature request"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1.5 uppercase text-[10px] tracking-wider">Detailed Message</label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your query, correction, or feedback in detail..."
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95 w-full sm:w-auto"
            >
              <Send size={14} /> Prepare Inquiry
            </button>
          </form>
        )}

        <div className="border-t border-slate-100 pt-6 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
          <div>
            <span className="font-bold text-slate-800 block mb-0.5">Direct Email:</span>
            <a href="mailto:sivasan0606@gmail.com" className="font-mono text-indigo-600 hover:underline">
              sivasan0606@gmail.com
            </a>
          </div>
          <div>
            <span className="font-bold text-slate-800 block mb-0.5">Response Window:</span>
            <span>Monday to Friday, 9:00 AM – 6:00 PM IST (24–48 business hours)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. PRIVACY POLICY PAGE
export function PrivacyPolicyPage({ onNavigateHome }: NavigationProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 font-sans space-y-8">
      <HomeBackLink onNavigateHome={onNavigateHome} />

      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Lock size={14} /> Privacy &amp; Data Transparency
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-xs mt-1 font-mono">
            Last Updated: November 26, 2026 • Aligned with India DPDP Act &amp; Google Publisher Policies
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">1. Introduction &amp; Client-Side Processing Guarantee</h2>
          <p>
            At SimplyTools (&quot;simplytools.in&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), protecting visitor privacy is foundational. This Privacy Policy describes what data is processed when you visit our website and how advertising cookies and local storage work.
          </p>
          <p className="bg-indigo-50/60 border border-indigo-100 p-3.5 rounded-xl text-indigo-950 font-medium">
            <strong>Core Privacy Architecture:</strong> All financial and tax calculations (GST amounts, salary figures, HRA rent inputs, invoice drafts, and burn rates) run locally inside your browser. We do not collect, transmit, or store your financial calculator inputs on remote servers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p>
            SimplyTools uses Google AdSense to help fund free access to our calculators and tax guides. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites on the Internet.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to SimplyTools and/or other sites on the Internet.</li>
            <li>You may opt out of personalized advertising at any time via <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">Google Ads Settings</a>.</li>
            <li>You may also opt out of third-party vendors&apos; use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">www.aboutads.info</a>.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">3. Standard Infrastructure Log Files</h2>
          <p>
            Like most websites hosted on global edge networks (such as Cloudflare Pages), basic HTTP access metadata—such as IP address, browser type, timestamp, and referring URL—is processed transiently for DDoS protection, caching, and uptime security.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">4. Browser Local Storage</h2>
          <p>
            SimplyTools uses browser <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-indigo-700 text-[11px]">localStorage</code> solely to retain non-sensitive convenience state on your own device (such as your recent local GST calculation history and cookie banner acknowledgement). You can erase this at any time from your browser settings.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">5. External Links &amp; Partner Referrals</h2>
          <p>
            Our guides link to official government portals (such as gst.gov.in and incometax.gov.in) as well as third-party accounting software providers. External websites operate under their own privacy policies and terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">6. Contact for Privacy Inquiries</h2>
          <p>
            For privacy questions or data inquiries, email <a href="mailto:sivasan0606@gmail.com" className="font-mono font-bold text-indigo-600 underline">sivasan0606@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
}

// 4. TERMS OF SERVICE PAGE
export function TermsPage({ onNavigateHome }: NavigationProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 font-sans space-y-8">
      <HomeBackLink onNavigateHome={onNavigateHome} />

      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <Scale size={14} /> Legal Terms &amp; Conditions
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-slate-500 text-xs mt-1 font-mono">
            Last Updated: November 26, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">1. Acceptance of Terms</h2>
          <p>
            By accessing or using SimplyTools (&quot;simplytools.in&quot;), you agree to abide by these Terms of Service and applicable Indian laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">2. Educational &amp; Estimation Scope</h2>
          <p>
            All calculators and articles on SimplyTools—including GST breakdowns, Cost-Plus pricing, Income Tax comparisons, TDS calculations, HRA exemptions, and Startup Runway—are provided strictly for educational and preliminary self-estimation purposes.
          </p>
          <p className="bg-amber-50 border border-amber-200/60 p-3.5 rounded-xl text-amber-950 font-medium">
            <strong>Professional Advisory Notice:</strong> Nothing on SimplyTools constitutes formal Chartered Accountant (CA) advice, statutory audit certification, or legal tax representation. Verify final returns with a qualified professional before filing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">3. Invoice Formatting Utility Notice</h2>
          <p>
            The GST Invoice Generator formats draft PDF invoices inside your browser. SimplyTools is not a payment gateway or GST Suvidha Provider (GSP), does not transmit funds, and does not generate government Invoice Reference Numbers (IRN).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">4. Limitation of Liability</h2>
          <p>
            SimplyTools and its operators shall not be liable for statutory fines, interest levies, filing delays, or commercial losses arising from reliance on calculator estimates or educational summaries.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">5. Governing Law</h2>
          <p>
            These Terms are governed by the laws of India.
          </p>
        </section>
      </div>
    </div>
  );
}

// 5. DISCLAIMER PAGE
export function DisclaimerPage({ onNavigateHome }: NavigationProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 font-sans space-y-8">
      <HomeBackLink onNavigateHome={onNavigateHome} />

      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <AlertTriangle size={14} /> Statutory &amp; Financial Disclaimer
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            Financial &amp; Tax Compliance Disclaimer
          </h1>
          <p className="text-slate-500 text-xs mt-1 font-mono">
            Last Updated: November 26, 2026
          </p>
        </div>

        <div className="space-y-4">
          <p>
            The calculators, examples, and articles published on <strong>SimplyTools (simplytools.in)</strong> are intended exclusively for general financial literacy, business planning, and preliminary estimation.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <h2 className="font-bold text-slate-900 text-sm">Important Disclosures:</h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-600 text-xs leading-relaxed">
              <li><strong>No Professional Client Relationship:</strong> Using this portal does not establish a Chartered Accountant, tax practitioner, or legal advisory relationship.</li>
              <li><strong>Verify Official Portals:</strong> Tax slabs, GST Council rates, TDS thresholds, and filing deadlines change periodically. Confirm statutory filings directly on <a href="https://www.gst.gov.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold inline-flex items-center gap-0.5">gst.gov.in <ExternalLink size={10} /></a>, <a href="https://www.incometax.gov.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold inline-flex items-center gap-0.5">incometax.gov.in <ExternalLink size={10} /></a>, and <a href="https://cbic-gst.gov.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold inline-flex items-center gap-0.5">cbic-gst.gov.in <ExternalLink size={10} /></a>.</li>
              <li><strong>Affiliate &amp; Advertising Disclosure:</strong> SimplyTools displays Google AdSense advertisements and participates in partner referral programs with selected accounting software providers (including Vyapar, Zoho Books, Giddh, and Razorpay). Outbound commercial partner links are marked with <code className="bg-slate-100 px-1 rounded">rel=&quot;sponsored&quot;</code> and never increase your price.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// 6. EDITORIAL POLICY PAGE
export function EditorialPolicyPage({ onNavigateHome }: NavigationProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 font-sans space-y-8">
      <HomeBackLink onNavigateHome={onNavigateHome} />

      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            <FileText size={14} /> Editorial Standards
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">
            Editorial Policy &amp; Fact-Checking Process
          </h1>
          <p className="text-slate-500 text-xs mt-1 font-mono">
            Last Reviewed: November 26, 2026
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">1. Editorial Independence</h2>
          <p>
            Every guide, worked numerical example, and software comparison on SimplyTools is written and reviewed independently. Commercial partnerships or referral arrangements never dictate our statutory explanations, tax math, or software trade-off notes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">2. Primary Statutory Reference Sources</h2>
          <p>
            Before publication or annual revision, articles and calculator formulas are verified against official Government of India primary sources:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs">
            <li>Income Tax Act, 1961 &amp; Central Board of Direct Taxes (CBDT) Circulars (<a href="https://incometaxindia.gov.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">incometaxindia.gov.in</a>)</li>
            <li>Central Goods and Services Tax (CGST) Act, 2017 &amp; CGST Rules (<a href="https://cbic-gst.gov.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">cbic-gst.gov.in</a>)</li>
            <li>GST Council Press Releases &amp; Rate Notifications (<a href="https://gstcouncil.gov.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">gstcouncil.gov.in</a>)</li>
            <li>Reserve Bank of India (RBI) Payment System &amp; MDR Guidelines (<a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">rbi.org.in</a>)</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 font-display">3. Ongoing Updates &amp; Corrections Workflow</h2>
          <p>
            Each guide displays both its original publication date and its most recent editorial review date. If you notice an outdated threshold, rate slab, or typo anywhere on SimplyTools, please email{' '}
            <a href="mailto:sivasan0606@gmail.com" className="font-mono font-bold text-indigo-600 underline">sivasan0606@gmail.com</a>. Verified corrections are deployed promptly.
          </p>
        </section>
      </div>
    </div>
  );
}
