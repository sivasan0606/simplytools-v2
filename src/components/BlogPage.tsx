/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, Calendar, User, Clock, ArrowLeft, ChevronRight, BookOpen, Filter, CheckCircle, Share2, Wrench, ChevronDown, ChevronUp, AlertCircle, Calculator } from 'lucide-react';
import { BlogPost, SiteSettings } from '../types';
import { CALCULATOR_META, CalculatorType } from '../data/siteRoutes';

const TROUBLESHOOTING_DATA = {
  zoho: [
    {
      id: 'zoho-1',
      title: 'Fix: E-Invoices stuck in "Pending" status (IRP Portal Sync Failure)',
      issue: 'Your e-invoices remain in "Pending" status and Zoho Books does not generate the mandatory Government IRN or Signed QR code.',
      rootCause: 'Your dedicated GSP API credentials for the e-Invoice portal are expired, missing, or replaced by your regular GST portal login.',
      steps: [
        'Open Zoho Books, click Settings (Gear Icon) in the top right, and navigate to Preferences > E-Invoicing.',
        'Locate your active portal username and select "Edit Credentials".',
        'Enter the dedicated GSP API Username and Password generated on the Government e-Invoice portal (not your daily GST portal password).',
        'Click "Save & Validate", then open the pending invoice and click "Push to IRP" to generate the IRN immediately.'
      ]
    },
    {
      id: 'zoho-2',
      title: 'Fix: Automatic bank feeds skipping Section 194J TDS deductions',
      issue: 'Imported bank feeds match the lower net received amount without booking the 2% or 10% TDS withheld by your client.',
      rootCause: 'Direct automatic matching maps the bank deposit straight to invoice payment unless TDS Receivable is explicitly enabled.',
      steps: [
        'Open the Banking module and select your active current account.',
        'Select the incoming transaction and choose "Record Payment" / "Match" with manual adjustment.',
        'Check "Tax Deducted?" under the customer payment form, choose Section 194J (2% or 10%), and enter the withheld TDS amount.',
        'Save the entry so the withheld tax flows cleanly into your TDS Receivable ledger for Form 26AS reconciliation.'
      ]
    },
    {
      id: 'zoho-3',
      title: 'Fix: Zoho Books applying CGST/SGST on an inter-state customer',
      issue: 'The invoice calculates intra-state CGST and SGST even though your customer is registered in a different state.',
      rootCause: 'The customer profile is missing a state code or has the wrong "Place of Supply" selected.',
      steps: [
        'Open Contacts and select the affected customer record.',
        'Click Edit, verify the 15-digit GSTIN, and update the "Place of Supply" dropdown to match the buyer’s registered state.',
        'Save the contact and refresh your draft invoice—Zoho Books will immediately recalculate using unified IGST.'
      ]
    }
  ],
  vyapar: [
    {
      id: 'vyapar-1',
      title: 'Fix: Offline PDF invoices combining CGST and SGST into one tax column',
      issue: 'Printed invoices display a single combined tax figure instead of separate CGST and SGST breakdown columns.',
      rootCause: 'The selected print template hides itemized tax split columns to fit narrow paper formats.',
      steps: [
        'Open Vyapar on desktop or mobile and navigate to Settings > Print Settings > Change Theme.',
        'Choose an A4 GST-ready invoice template and click "Customize Theme".',
        'Enable "Show Tax Breakdown (CGST/SGST)" and save your layout preferences.'
      ]
    },
    {
      id: 'vyapar-2',
      title: 'Fix: Automatic Google Drive cloud backup failing repeatedly',
      issue: 'Vyapar displays a backup warning banner indicating cloud sync could not complete.',
      rootCause: 'Expired Google OAuth session token or revoked Android background storage permissions.',
      steps: [
        'Open device Settings > Apps > Vyapar > Permissions and confirm Storage/Files access is allowed.',
        'Inside Vyapar, open Settings > Sync & Backup > Auto Backup.',
        'Disconnect the existing Google account, re-authenticate cleanly, and click "Backup Now" to verify.'
      ]
    },
    {
      id: 'vyapar-3',
      title: 'Fix: Party ledger mismatches after bulk Excel import',
      issue: 'Receivable balances do not reconcile with your opening trial balance after spreadsheet migration.',
      rootCause: 'Imported Excel cells contained currency symbols, commas, or trailing spaces in the Opening Balance column.',
      steps: [
        'Export the imported party ledger to inspect malformed rows.',
        'Clean the source Excel sheet so Opening Balance cells contain pure numeric values without "₹" or commas.',
        'Re-import using the standard Vyapar template and re-check total receivables against your closing balance sheet.'
      ]
    }
  ],
  giddh: [
    {
      id: 'giddh-1',
      title: 'Fix: Discrepancy between Trial Balance and Branch Analytical Ledger',
      issue: 'Branch summary charts show figures that differ from consolidated trial balance totals.',
      rootCause: 'Unmapped opening balances after adding a new regional branch GSTIN.',
      steps: [
        'Select the affected branch from the top-right branch switcher in Giddh.',
        'Verify all Opening Balances match the prior financial year audited closing trial balance.',
        'Navigate to Settings > Utilities and trigger a ledger refresh so consolidated branch statements synchronize.'
      ]
    },
    {
      id: 'giddh-2',
      title: 'Fix: REST API invoice creation webhooks failing state validation',
      issue: 'Automated CRM-to-Giddh invoice payloads fail with a schema validation error.',
      rootCause: 'Missing two-digit numeric GST state code inside the billing address object.',
      steps: [
        'Inspect the failed webhook payload in your Giddh developer logs.',
        'Ensure the billing address includes the valid two-digit GST state code (e.g., "27" for Maharashtra, "29" for Karnataka).',
        'Confirm your company Auth-Key header is active and re-test the request.'
      ]
    },
    {
      id: 'giddh-3',
      title: 'Fix: Multi-branch GSTR-1 JSON rejected by the GST Portal',
      issue: 'Exported GSTR-1 JSON fails schema validation on upload to gst.gov.in.',
      rootCause: 'Missing 4/6-digit HSN/SAC codes or invalid 15-character buyer GSTINs in one branch.',
      steps: [
        'Open the GST module in Giddh for the target filing period and run "Validate Return Data".',
        'Fix every flagged line item under Error Logs (typically missing HSN codes or B2B GSTIN typos).',
        'Re-export the validated JSON and upload it to the GST Portal.'
      ]
    }
  ]
};

interface BlogPageProps {
  posts: BlogPost[];
  settings: SiteSettings;
  onNavigateToCalculator?: (calc?: CalculatorType) => void;
  selectedSlug?: string | null;
  onSelectSlug?: (slug: string | null) => void;
}

export default function BlogPage({ posts, settings, onNavigateToCalculator, selectedSlug, onSelectSlug }: BlogPageProps) {
  const [internalPostId, setInternalPostId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.replace(/\/+$/, '');
      if (path.startsWith('/guides/')) {
        return decodeURIComponent(path.slice('/guides/'.length)) || null;
      }
      const params = new URLSearchParams(window.location.search);
      return params.get('slug') || null;
    }
    return null;
  });

  const selectedPostId = selectedSlug !== undefined ? selectedSlug : internalPostId;

  const handleSelectPost = (idOrSlug: string | null, e?: React.MouseEvent) => {
    if (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
    }

    const post = idOrSlug ? posts.find(p => p.id === idOrSlug || p.slug === idOrSlug) : null;
    const targetSlug = post ? post.slug : null;

    setInternalPostId(targetSlug);
    if (onSelectSlug) {
      onSelectSlug(targetSlug);
    }

    if (typeof window !== 'undefined') {
      const targetUrl = targetSlug ? `/guides/${targetSlug}` : '/guides';
      if (window.location.pathname + window.location.search !== targetUrl) {
        window.history.pushState({ view: 'blog', slug: targetSlug }, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedShare, setCopiedShare] = useState(false);
  const [troubleSoftware, setTroubleSoftware] = useState<'zoho' | 'vyapar' | 'giddh'>('zoho');
  const [expandedTroubleId, setExpandedTroubleId] = useState<string | null>('zoho-1');

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);
    return parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={pIdx} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={pIdx} className="italic text-slate-800">{part.slice(1, -1)}</em>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={pIdx} className="bg-slate-100 text-indigo-800 font-mono text-[12px] px-1.5 py-0.5 rounded">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  const categories = useMemo(() => {
    const list = new Set(posts.map(p => p.category));
    return ['All', ...Array.from(list)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const activePost = useMemo(() => {
    return posts.find(p => p.id === selectedPostId || p.slug === selectedPostId) || null;
  }, [posts, selectedPostId]);

  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    const sameCategory = posts.filter(p => p.id !== activePost.id && p.category === activePost.category);
    const others = posts.filter(p => p.id !== activePost.id && p.category !== activePost.category);
    return [...sameCategory, ...others].slice(0, 3);
  }, [posts, activePost]);

  const shareArticle = (title: string) => {
    if (navigator.share) {
      navigator.share({ title, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  // Editorial Article Detail View
  if (activePost) {
    const relatedCalcKey = (activePost.relatedCalculator as CalculatorType) || 'gst';
    const relatedCalc = CALCULATOR_META[relatedCalcKey] || CALCULATOR_META.gst;

    return (
      <div className="max-w-4xl mx-auto py-6 font-sans">
        <a
          href="/guides"
          onClick={(e) => handleSelectPost(null, e)}
          className="group inline-flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors text-xs font-semibold mb-6"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to All Tax &amp; Business Guides</span>
        </a>

        <article className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-indigo-700 uppercase tracking-wider mb-4">
            <span className="bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
              {activePost.category}
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 text-slate-500 font-medium normal-case">
              <Calendar size={12} /> Published {activePost.publishedAt}
            </span>
            {activePost.updatedAt && (
              <>
                <span className="text-slate-300">•</span>
                <span className="text-emerald-700 font-medium normal-case">
                  Reviewed {activePost.updatedAt}
                </span>
              </>
            )}
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 text-slate-500 font-medium normal-case">
              <Clock size={12} /> {activePost.readTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight mb-4">
            {activePost.title}
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
            {activePost.excerpt}
          </p>

          <div className="flex items-center gap-3 pb-6 mb-8 border-b border-slate-100">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-sm">
              {activePost.author.charAt(0) || 'S'}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">{activePost.author}</p>
              <p className="text-[11px] text-slate-500">SimplyTools Editorial &amp; Statutory Verification Team</p>
            </div>
            <button
              type="button"
              onClick={() => shareArticle(activePost.title)}
              className="ml-auto flex items-center gap-1.5 text-slate-600 hover:text-indigo-600 border border-slate-200 hover:border-indigo-200 px-3.5 py-1.5 rounded-xl text-xs transition-all bg-white"
            >
              {copiedShare ? <CheckCircle size={13} className="text-emerald-500" /> : <Share2 size={13} />}
              <span>{copiedShare ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>

          <div className="prose prose-slate max-w-none text-slate-700 text-[15px] leading-relaxed space-y-5">
            {activePost.content.split('\n\n').map((paragraph, idx) => {
              const trimmed = paragraph.trim();

              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-lg font-bold font-display text-slate-900 mt-8 mb-2 border-l-4 border-indigo-600 pl-3">
                    {renderFormattedText(trimmed.replace('### ', ''))}
                  </h3>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={idx} className="text-xl font-bold font-display text-slate-900 mt-10 mb-3 border-b border-slate-100 pb-2">
                    {renderFormattedText(trimmed.replace('## ', ''))}
                  </h2>
                );
              }
              if (trimmed.startsWith('> ')) {
                return (
                  <blockquote key={idx} className="bg-indigo-50/70 border-l-4 border-indigo-600 p-4 rounded-r-xl my-6 text-indigo-950 font-medium text-sm leading-relaxed">
                    {renderFormattedText(trimmed.replace('> ', ''))}
                  </blockquote>
                );
              }
              if (trimmed.includes('|')) {
                const lines = trimmed.split('\n').filter(line => line.includes('|'));
                const rows = lines.map(line => line.split('|').map(cell => cell.trim()).filter(Boolean));
                if (rows.length > 1) {
                  return (
                    <div key={idx} className="overflow-x-auto my-6 border border-slate-200 rounded-2xl shadow-xs">
                      <table className="w-full text-xs sm:text-sm text-left">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-800">
                            {rows[0].map((cell, cidx) => (
                              <th key={cidx} className="p-3 whitespace-nowrap">{renderFormattedText(cell)}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {rows.slice(2).map((row, ridx) => (
                            <tr key={ridx} className="hover:bg-slate-50/50">
                              {row.map((cell, cidx) => (
                                <td key={cidx} className="p-3 text-slate-700">{renderFormattedText(cell)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
              }
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                const items = trimmed.split('\n').filter(line => line.trim().startsWith('- ') || line.trim().startsWith('* '));
                return (
                  <ul key={idx} className="space-y-2.5 my-4 pl-2 list-none">
                    {items.map((item, iIdx) => {
                      const cleanItem = item.trim().replace(/^[-*]\s+/, '');
                      return (
                        <li key={iIdx} className="flex items-start gap-2.5 text-slate-700 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2.5 shrink-0" />
                          <span>{renderFormattedText(cleanItem)}</span>
                        </li>
                      );
                    })}
                  </ul>
                );
              }
              if (/^\d+\.\s/.test(trimmed)) {
                const items = trimmed.split('\n').filter(line => /^\d+\.\s/.test(line.trim()));
                if (items.length > 0) {
                  return (
                    <ol key={idx} className="space-y-2.5 my-4 pl-1">
                      {items.map((item, iIdx) => {
                        const cleanItem = item.trim().replace(/^\d+\.\s+/, '');
                        return (
                          <li key={iIdx} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                            <span className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {iIdx + 1}
                            </span>
                            <span className="flex-1">{renderFormattedText(cleanItem)}</span>
                          </li>
                        );
                      })}
                    </ol>
                  );
                }
              }

              // Disclosed partner cards (rendered only in software comparison articles that explicitly include them)
              if (paragraph.includes('Vyapar Affiliate Link')) {
                const defaultLink = 'https://www.vyaparapp.in/?referrer_code=6VDQKQM';
                const finalVyaparLink = settings.vyaparLink?.trim() || defaultLink;
                return (
                  <div key={idx} className="my-6 p-5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Partner Link Disclosure</span>
                      <h4 className="font-display font-bold text-slate-900 text-sm mt-0.5">Explore Vyapar Offline GST Billing</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Desktop and mobile GST invoicing designed for Indian retail shops and distributors.</p>
                    </div>
                    <a
                      href={finalVyaparLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition-all whitespace-nowrap"
                    >
                      <span>Visit Vyapar</span>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                );
              }

              if (paragraph.includes('Zoho Affiliate Link')) {
                const finalLink = settings.zohoLink || 'https://go.zoho.com/2ysQ';
                return (
                  <div key={idx} className="my-6 p-5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Partner Link Disclosure</span>
                      <h4 className="font-display font-bold text-slate-900 text-sm mt-0.5">Explore Zoho Books Cloud Accounting</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Double-entry accounting, GSTR-2B reconciliation, and multi-currency invoicing for service teams.</p>
                    </div>
                    <a
                      href={finalLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition-all whitespace-nowrap"
                    >
                      <span>Visit Zoho Books</span>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                );
              }

              if (paragraph.includes('Giddh Unique Sign-Up Link') || paragraph.includes('Giddh Affiliate Link')) {
                const finalGiddhLink = settings.giddhLink?.trim() || 'https://giddh.com?ref=kpe65SV';
                return (
                  <div key={idx} className="my-6 p-5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Partner Link Disclosure</span>
                      <h4 className="font-display font-bold text-slate-900 text-sm mt-0.5">Explore Giddh Multi-Branch Ledger</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Cloud double-entry accounting with multi-branch consolidation and developer APIs.</p>
                    </div>
                    <a
                      href={finalGiddhLink}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition-all whitespace-nowrap"
                    >
                      <span>Visit Giddh</span>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                );
              }

              return (
                <p key={idx} className="leading-relaxed">
                  {renderFormattedText(paragraph)}
                </p>
              );
            })}
          </div>

          {/* Interactive Companion Calculator Card */}
          <div className="mt-10 p-5 sm:p-6 bg-indigo-50/70 border border-indigo-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-indigo-600 text-white rounded-xl shrink-0">
                <Calculator size={18} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">Apply This Guide</span>
                <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base mt-0.5">
                  Try the {relatedCalc.shortName}
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">{relatedCalc.description}</p>
              </div>
            </div>
            <a
              href={relatedCalc.path}
              onClick={(e) => {
                if (onNavigateToCalculator && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
                  e.preventDefault();
                  onNavigateToCalculator(relatedCalc.id);
                }
              }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Open Calculator</span>
              <ChevronRight size={14} />
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-500">
            <a
              href="/guides"
              onClick={(e) => handleSelectPost(null, e)}
              className="text-indigo-600 hover:text-indigo-700 font-bold inline-flex items-center gap-1.5"
            >
              <ArrowLeft size={14} /> Back to Resource Hub
            </a>
            <span>
              Statutory educational guide — verify final filings on <a href="https://www.gst.gov.in" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-600">gst.gov.in</a> or <a href="https://www.incometax.gov.in" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-600">incometax.gov.in</a>.
            </span>
          </div>
        </article>

        {/* Related Guides Internal Link Graph */}
        {relatedPosts.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display font-bold text-slate-900 text-lg mb-4">Related Tax &amp; Business Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPosts.map(rel => (
                <a
                  key={rel.id}
                  href={`/guides/${rel.slug}`}
                  onClick={(e) => handleSelectPost(rel.slug, e)}
                  className="bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-5 flex flex-col justify-between transition-all hover:shadow-sm"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">{rel.category}</span>
                    <h3 className="font-display font-bold text-slate-900 text-sm leading-snug mt-1.5 line-clamp-2">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2">{rel.excerpt}</p>
                  </div>
                  <span className="text-xs font-semibold text-indigo-600 mt-4 inline-flex items-center gap-1">
                    Read Guide <ChevronRight size={12} />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Resource Hub Directory View
  return (
    <div className="space-y-8 font-sans">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
          <BookOpen size={12} className="text-indigo-600" />
          Indian Tax &amp; Financial Reference Library
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
          Tax Compliance &amp; Business Finance Guides
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
          In-depth handbooks with worked rupee examples covering GST Input Tax Credit, E-Way Bills, FY 2026-27 Income Tax slabs, Section 44AD/44ADA presumptive tax, Section 43B(h) MSME rules, and working capital optimization.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            id="blog-search-query-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search GST, Income Tax, Section 44ADA, TDS, HRA, or working capital..."
            aria-label="Search guides"
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 focus:bg-white rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pb-1 md:pb-0">
          <span className="text-[11px] text-slate-500 font-semibold mr-1 flex items-center gap-1 uppercase">
            <Filter size={12} /> Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Cards Grid — Semantic Anchor Links for Full Crawlability */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              whileHover={{ y: -3 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between"
            >
              <a
                href={`/guides/${post.slug}`}
                onClick={(e) => handleSelectPost(post.slug, e)}
                className="flex flex-col justify-between h-full group"
              >
                <div className="p-5">
                  <div className="flex items-center justify-between text-[10px] font-bold text-indigo-700 uppercase mb-3">
                    <span className="bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100/50">
                      {post.category}
                    </span>
                    <span className="text-slate-500 flex items-center gap-1 font-medium normal-case">
                      <Clock size={10} /> {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-slate-900 text-base leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
                    {post.title}
                  </h2>

                  <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/50 p-4 flex items-center justify-between text-[11px] text-slate-600">
                  <span className="font-medium flex items-center gap-1">
                    <User size={12} className="text-slate-400" /> {post.publishedAt}
                  </span>
                  <span className="text-indigo-600 font-bold inline-flex items-center gap-0.5 group-hover:underline">
                    Read Guide <ChevronRight size={12} />
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 text-slate-500 text-center py-16 rounded-3xl max-w-md mx-auto">
          <BookOpen className="mx-auto text-slate-300 mb-2" size={32} />
          <h3 className="font-display font-semibold text-slate-800 text-sm">No matching guides found</h3>
          <p className="text-xs mt-1 text-slate-500">Try selecting a different category or simplifying your search terms.</p>
        </div>
      )}

      {/* Practical Software Troubleshooting Playbook */}
      <section id="troubleshooting-guide" className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider mb-2.5">
            <Wrench size={12} className="text-indigo-600" />
            Accounting Software Playbook
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight">
            Common GST Software Sync &amp; Formatting Fixes
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
            Step-by-step resolutions for frequent e-Invoicing, Place of Supply, GSTR-1 schema, and backup issues across Zoho Books, Vyapar, and Giddh.
          </p>
        </div>

        <div className="flex border-b border-slate-100 pb-px gap-2 overflow-x-auto">
          {(['zoho', 'vyapar', 'giddh'] as const).map((soft) => (
            <button
              key={soft}
              type="button"
              onClick={() => {
                setTroubleSoftware(soft);
                setExpandedTroubleId(`${soft}-1`);
              }}
              className={`pb-3 px-4 text-xs sm:text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
                troubleSoftware === soft
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {soft === 'zoho' ? 'Zoho Books' : soft === 'giddh' ? 'Giddh Accounting' : 'Vyapar Billing'}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {TROUBLESHOOTING_DATA[troubleSoftware].map((prob) => {
            const isExpanded = expandedTroubleId === prob.id;
            return (
              <div
                key={prob.id}
                className={`border rounded-2xl transition-all overflow-hidden ${
                  isExpanded ? 'border-indigo-200 bg-slate-50/40' : 'border-slate-100 hover:border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedTroubleId(isExpanded ? null : prob.id)}
                  className="w-full text-left p-4 sm:p-5 flex justify-between items-start gap-4 focus:outline-none cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {troubleSoftware === 'zoho' ? 'Zoho Books' : troubleSoftware === 'giddh' ? 'Giddh' : 'Vyapar'}
                    </span>
                    <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {prob.title}
                    </h3>
                  </div>
                  <span className="mt-1 bg-slate-50 hover:bg-slate-100 p-1 rounded-lg border border-slate-100 text-slate-500 shrink-0">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                </button>

                {isExpanded && (
                  <div className="p-4 sm:p-5 pt-0 border-t border-slate-100/80 space-y-4 text-xs sm:text-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-slate-100">
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Symptom:</span>
                        <p className="text-slate-700 leading-relaxed">{prob.issue}</p>
                      </div>
                      <div className="border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-4">
                        <span className="text-[10px] text-rose-600 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                          <AlertCircle size={10} /> Root Cause:
                        </span>
                        <p className="text-slate-700 leading-relaxed">{prob.rootCause}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <span className="text-[10px] text-indigo-700 font-bold uppercase tracking-wider block">Resolution Steps:</span>
                      <ol className="space-y-2">
                        {prob.steps.map((step, idx) => (
                          <li key={idx} className="flex gap-3 items-start">
                            <span className="w-5 h-5 bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold text-xs rounded-full flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="text-slate-700 leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
