/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  Calculator,
  Settings,
  ShieldCheck,
  Star,
  Sparkles,
  DollarSign,
  Lock,
  Unlock,
  ShieldAlert,
  X,
  BookOpen,
  Home,
  Percent,
  TrendingUp,
  Calendar,
  Coins,
  FileSpreadsheet,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Components
import Logo from './components/Logo';
import GstCalculator from './components/GstCalculator';
import CostPlusCalculator from './components/CostPlusCalculator';
import IncomeTaxCalculator from './components/IncomeTaxCalculator';
import TdsCalculator from './components/TdsCalculator';
import HraCalculator from './components/HraCalculator';
import RunwayCalculator from './components/RunwayCalculator';
import WorkingCapitalCalculator from './components/WorkingCapitalCalculator';
import RazorpayFeeCalculator from './components/RazorpayFeeCalculator';
import GstInvoiceGenerator from './components/GstInvoiceGenerator';
import AffiliateSection from './components/AffiliateSection';
import ConsultationSection from './components/ConsultationSection';
import SnoopingSEO from './components/SnoopingSEO';
import AdminPanel from './components/AdminPanel';
import LegalModal from './components/LegalModal';
import BlogPage from './components/BlogPage';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
  DisclaimerPage,
  EditorialPolicyPage,
} from './components/pages/StaticPages';

// Types & Route Metadata
import { GSTCalculation, ConsultLead, SiteSettings, BlogPost, CostPlusCalculation } from './types';
import { COMPREHENSIVE_BLOG_POSTS } from './data/blogPosts';
import {
  SITE_ORIGIN,
  CALCULATOR_META,
  STATIC_PAGE_META,
  CalculatorType,
  ViewType,
  getViewPath,
  parseLocation,
} from './data/siteRoutes';

export const TAGLINES = [
  'Smarter Math. Zero Noise',
  'Financial & Tax Calculators for Indian Businesses',
  'Accurate Statutory Utilities & Practical Compliance Guides',
];

const DEFAULT_FOOTER_TEXT =
  '© 2026 SimplyTools.in — Independent Financial Calculators & Tax Compliance Guides for India.';

const DEFAULT_POSTS: BlogPost[] = COMPREHENSIVE_BLOG_POSTS;

function isPlainLeftClick(e: React.MouseEvent): boolean {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}

export default function App() {
  // Config Settings State
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('gst_site_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.adminPasscode) parsed.adminPasscode = 'admin123';
        if (!parsed.zohoLink || parsed.zohoLink === '' || parsed.zohoLink === 'https://go.zoho.com/J82J') {
          parsed.zohoLink = 'https://go.zoho.com/2ysQ';
        }
        if (parsed.quickbooksLink && !parsed.vyaparLink) {
          parsed.vyaparLink = parsed.quickbooksLink;
        }
        if (!parsed.vyaparLink || parsed.vyaparLink === '') {
          parsed.vyaparLink = 'https://www.vyaparapp.in/?referrer_code=6VDQKQM';
        }
        if (parsed.xeroLink && !parsed.giddhLink) {
          parsed.giddhLink = parsed.xeroLink;
        }
        if (!parsed.giddhLink || parsed.giddhLink === '') {
          parsed.giddhLink = 'https://giddh.com?ref=kpe65SV';
        }
        if (parsed.showSponsorSection === undefined) parsed.showSponsorSection = false;
        if (parsed.showAffiliateSection === undefined) parsed.showAffiliateSection = true;
        if (parsed.showAdSense === undefined) parsed.showAdSense = true;
        if (!parsed.razorpayLink || parsed.razorpayLink === '') {
          parsed.razorpayLink = 'https://rzp.io/rzp/LDcj8IDc';
        }
        parsed.showBlogSection = true;

        if (!parsed.siteName) parsed.siteName = 'SimplyTools';
        if (!parsed.siteSubtitle) parsed.siteSubtitle = 'Smarter Math. Zero Noise';
        if (!parsed.gstTitle) parsed.gstTitle = 'Online GST Calculator (CGST, SGST & IGST)';
        if (!parsed.gstSubtitle) {
          parsed.gstSubtitle =
            'Compute GST-exclusive and GST-inclusive invoice breakdowns across 0%, 5%, 12%, 18%, and 28% rate slabs aligned with CGST Rules.';
        }
        if (!parsed.costPlusTitle) parsed.costPlusTitle = 'Cost-Plus Pricing & Margin Calculator';
        if (!parsed.costPlusSubtitle) {
          parsed.costPlusSubtitle =
            'Combine direct materials, labor, and overhead per unit to compute sustainable retail prices, gross margins, and bulk discount tiers.';
        }
        if (!parsed.calculatorsTabName) parsed.calculatorsTabName = 'Calculators';
        if (!parsed.blogTabName) parsed.blogTabName = 'Tax & Business Guides';

        // Migrate any legacy promotional footer text stored in returning visitors' browsers
        if (
          !parsed.footerText ||
          /monetization|adsense compliance|maximum seo/i.test(parsed.footerText)
        ) {
          parsed.footerText = DEFAULT_FOOTER_TEXT;
        }

        return parsed;
      } catch {
        /* ignore corrupted storage */
      }
    }
    return {
      adsenseClientId: '',
      zohoLink: 'https://go.zoho.com/2ysQ',
      vyaparLink: 'https://www.vyaparapp.in/?referrer_code=6VDQKQM',
      giddhLink: 'https://giddh.com?ref=kpe65SV',
      tallyLink: '',
      razorpayLink: 'https://rzp.io/rzp/LDcj8IDc',
      customConsultationLink: '',
      consultantSponsorFee: '250',
      adminPasscode: 'admin123',
      showSponsorSection: false,
      showAffiliateSection: true,
      showAdSense: true,
      showBlogSection: true,
      siteName: 'SimplyTools',
      siteSubtitle: 'Smarter Math. Zero Noise',
      gstTitle: 'Online GST Calculator (CGST, SGST & IGST)',
      gstSubtitle:
        'Compute GST-exclusive and GST-inclusive invoice breakdowns across 0%, 5%, 12%, 18%, and 28% rate slabs aligned with CGST Rules.',
      costPlusTitle: 'Cost-Plus Pricing & Margin Calculator',
      costPlusSubtitle:
        'Combine direct materials, labor, and overhead per unit to compute sustainable retail prices, gross margins, and bulk discount tiers.',
      calculatorsTabName: 'Calculators',
      blogTabName: 'Tax & Business Guides',
      footerText: DEFAULT_FOOTER_TEXT,
    };
  });

  // Leads State
  const [leads, setLeads] = useState<ConsultLead[]>(() => {
    const saved = localStorage.getItem('gst_consult_leads');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        /* ignore */
      }
    }
    return [];
  });

  // Calculation History States (stored locally in user browser)
  const [history, setHistory] = useState<GSTCalculation[]>(() => {
    const saved = localStorage.getItem('gst_calc_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        /* ignore */
      }
    }
    return [];
  });

  const [costPlusHistory, setCostPlusHistory] = useState<CostPlusCalculation[]>(() => {
    const saved = localStorage.getItem('costplus_calc_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        /* ignore */
      }
    }
    return [];
  });

  // Internal owner analytics counters
  const [affiliateClicks, setAffiliateClicks] = useState<{ [key: string]: number }>(() => {
    const saved = localStorage.getItem('gst_affiliate_clicks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        /* ignore */
      }
    }
    return { zoho: 0, vyapar: 0, giddh: 0, tally: 0 };
  });

  // Initial route state parsed from clean URL path OR legacy ?page= / ?calc= query parameters
  const initialRoute = useMemo(() => {
    if (typeof window !== 'undefined') {
      return parseLocation(window.location.pathname, window.location.search);
    }
    return {
      view: 'calculator' as ViewType,
      calculatorType: 'gst' as CalculatorType,
      blogSlug: null as string | null,
      wasLegacyQuery: false,
    };
  }, []);

  const [showAdmin, setShowAdmin] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>(initialRoute.view);
  const [calculatorType, setCalculatorType] = useState<CalculatorType>(initialRoute.calculatorType);
  const [currentBlogSlug, setCurrentBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const [activeCategoryTab, setActiveCategoryTab] = useState<'all' | 'tax' | 'business' | 'roadmap'>('all');

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('gst_site_blog_posts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Automatically upgrade returning visitors to the latest 18 curated editorial guides
        const needsRefresh =
          !Array.isArray(parsed) ||
          parsed.length < DEFAULT_POSTS.length ||
          parsed.some((p: BlogPost) => !p.updatedAt);
        if (needsRefresh) {
          localStorage.setItem('gst_site_blog_posts', JSON.stringify(DEFAULT_POSTS));
          return DEFAULT_POSTS;
        }
        return parsed;
      } catch {
        /* ignore */
      }
    }
    return DEFAULT_POSTS;
  });

  const [isAuthorized, setIsAuthorized] = useState<boolean>(() => {
    return localStorage.getItem('gst_owner_authorized') === 'true';
  });
  const [passcodeModalOpen, setPasscodeModalOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<boolean>(() => {
    return localStorage.getItem('gst_cookie_consent') === 'true';
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [isOwnerModeEnabled, setIsOwnerModeEnabled] = useState<boolean>(() => {
    return (
      localStorage.getItem('gst_owner_mode_enabled') === 'true' ||
      localStorage.getItem('gst_owner_authorized') === 'true'
    );
  });

  // Normalize legacy query URLs (/?calc=... or /?page=...) into clean semantic paths on first load
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (initialRoute.wasLegacyQuery) {
      const cleanUrl = getViewPath(
        initialRoute.view,
        initialRoute.calculatorType,
        initialRoute.blogSlug
      );
      window.history.replaceState(
        {
          view: initialRoute.view,
          calc: initialRoute.calculatorType,
          slug: initialRoute.blogSlug,
        },
        '',
        cleanUrl
      );
    }
  }, [initialRoute]);

  // Sync browser back/forward navigation with clean paths & legacy queries
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseLocation(window.location.pathname, window.location.search);
      setCurrentView(parsed.view);
      setCalculatorType(parsed.calculatorType);
      setCurrentBlogSlug(parsed.blogSlug);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateView = (view: ViewType, e?: React.MouseEvent, blogSlug: string | null = null) => {
    if (e) {
      if (!isPlainLeftClick(e)) return;
      e.preventDefault();
    }
    const nextCalc = view === 'calculator' ? calculatorType : calculatorType;
    const nextSlug = view === 'blog' ? blogSlug : null;
    setCurrentView(view);
    setCurrentBlogSlug(nextSlug);

    if (typeof window !== 'undefined') {
      const targetPath = getViewPath(view, nextCalc, nextSlug);
      if (window.location.pathname + window.location.search !== targetPath) {
        window.history.pushState({ view, calc: nextCalc, slug: nextSlug }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateCalculator = (calc: CalculatorType, e?: React.MouseEvent) => {
    if (e) {
      if (!isPlainLeftClick(e)) return;
      e.preventDefault();
    }
    setCurrentView('calculator');
    setCalculatorType(calc);
    setCurrentBlogSlug(null);

    if (typeof window !== 'undefined') {
      const targetPath = getViewPath('calculator', calc, null);
      if (window.location.pathname + window.location.search !== targetPath) {
        window.history.pushState({ view: 'calculator', calc, slug: null }, '', targetPath);
      }
    }
  };

  const handleNavigateGuide = (slug: string, e?: React.MouseEvent) => {
    handleNavigateView('blog', e, slug);
  };

  // Optional owner console activation query parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('owner') === 'true' || params.get('admin') === 'true') {
      setIsOwnerModeEnabled(true);
      localStorage.setItem('gst_owner_mode_enabled', 'true');
      const url = new URL(window.location.href);
      url.searchParams.delete('owner');
      url.searchParams.delete('admin');
      window.history.replaceState({}, '', url.pathname + url.search);
    }
  }, []);

  // Single Authoritative Document Metadata, Canonical & OpenGraph Updater
  useEffect(() => {
    if (typeof document === 'undefined') return;

    let title = CALCULATOR_META.gst.title;
    let description = CALCULATOR_META.gst.description;
    let canonicalPath = '/';

    if (currentView === 'calculator') {
      const meta = CALCULATOR_META[calculatorType] || CALCULATOR_META.gst;
      title = meta.title;
      description = meta.description;
      canonicalPath = meta.path;
    } else if (currentView === 'blog') {
      const activePost = currentBlogSlug
        ? posts.find((p) => p.slug === currentBlogSlug || p.id === currentBlogSlug)
        : null;
      if (activePost) {
        title = `${activePost.title} – SimplyTools`;
        description = activePost.excerpt;
        canonicalPath = `/guides/${activePost.slug}`;
      } else {
        title = 'Tax, GST & Business Finance Guides – SimplyTools';
        description =
          'In-depth Indian GST, Income Tax, TDS, HRA, e-invoicing, and working capital guides with statutory references and worked rupee examples.';
        canonicalPath = '/guides';
      }
    } else {
      const staticMeta = STATIC_PAGE_META[currentView];
      if (staticMeta) {
        title = staticMeta.title;
        description = staticMeta.description;
        canonicalPath = staticMeta.path;
      }
    }

    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
    document.title = title;

    const setMeta = (selector: string, attrName: string, attrValue: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [currentView, calculatorType, currentBlogSlug, posts]);

  // Persist user preferences and local calculator histories
  useEffect(() => {
    localStorage.setItem('gst_site_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('gst_consult_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('gst_calc_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (!isAuthorized && activeCategoryTab === 'roadmap') {
      setActiveCategoryTab('all');
    }
  }, [isAuthorized, activeCategoryTab]);

  useEffect(() => {
    localStorage.setItem('costplus_calc_history', JSON.stringify(costPlusHistory));
  }, [costPlusHistory]);

  useEffect(() => {
    localStorage.setItem('gst_affiliate_clicks', JSON.stringify(affiliateClicks));
  }, [affiliateClicks]);

  useEffect(() => {
    localStorage.setItem('gst_site_blog_posts', JSON.stringify(posts));
  }, [posts]);

  const handleOpenAdminConsole = () => {
    if (showAdmin) {
      setShowAdmin(false);
    } else if (isAuthorized) {
      setShowAdmin(true);
    } else {
      setPasscodeModalOpen(true);
      setPasscodeInput('');
      setPasscodeError('');
    }
  };

  const handleVerifyPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPasscode = settings.adminPasscode || 'admin123';
    if (passcodeInput === correctPasscode) {
      setIsAuthorized(true);
      localStorage.setItem('gst_owner_authorized', 'true');
      setPasscodeModalOpen(false);
      setShowAdmin(true);
      setPasscodeError('');
    } else {
      setPasscodeError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogoutAdmin = () => {
    setIsAuthorized(false);
    setIsOwnerModeEnabled(false);
    localStorage.setItem('gst_owner_authorized', 'false');
    localStorage.removeItem('gst_owner_mode_enabled');
    setShowAdmin(false);
  };

  const handleAddPost = (newPost: BlogPost) => setPosts((prev) => [newPost, ...prev]);
  const handleDeletePost = (id: string) => setPosts((prev) => prev.filter((p) => p.id !== id));
  const handleAddCalculation = (calc: GSTCalculation) => setHistory((prev) => [calc, ...prev.slice(0, 19)]);
  const handleClearHistory = () => setHistory([]);
  const handleAddCostPlusCalculation = (calc: CostPlusCalculation) =>
    setCostPlusHistory((prev) => [calc, ...prev.slice(0, 19)]);
  const handleClearCostPlusHistory = () => setCostPlusHistory([]);

  const handleLeadSubmit = (newLeadData: Omit<ConsultLead, 'id' | 'timestamp' | 'status'>) => {
    const newLead: ConsultLead = {
      ...newLeadData,
      id: `lead-${Date.now()}`,
      timestamp: Date.now(),
      status: 'new',
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  const handleUpdateLeadStatus = (leadId: string, status: ConsultLead['status']) => {
    setLeads((prev) => prev.map((lead) => (lead.id === leadId ? { ...lead, status } : lead)));
  };

  const handleDeleteLead = (leadId: string) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== leadId));
  };

  const handleTrackAffiliateClick = (id: string) => {
    setAffiliateClicks((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const handleTrackSponsorBooking = () => {
    setAffiliateClicks((prev) => ({
      ...prev,
      tally: (prev.tally || 0) + 1,
    }));
  };

  const handleSaveSettings = (newSettings: SiteSettings) => setSettings(newSettings);

  // Pick 3 relevant editorial guides for the currently active calculator
  const relatedGuidesForCalculator = useMemo(() => {
    const directMatches = posts.filter((p) => p.relatedCalculator === calculatorType);
    if (directMatches.length >= 3) return directMatches.slice(0, 3);
    const others = posts.filter((p) => p.relatedCalculator !== calculatorType);
    return [...directMatches, ...others].slice(0, 3);
  }, [posts, calculatorType]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Main Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo Link */}
          <a
            href="/"
            onClick={(e) => handleNavigateCalculator('gst', e)}
            className="flex items-center gap-3 group"
          >
            <Logo variant="mark" size={38} />
            <div>
              <span className="block font-display font-bold text-[#5A39D0] text-lg sm:text-xl tracking-tight leading-none">
                simply
                <span className="relative inline-block">
                  tools
                  <span className="absolute left-0 -bottom-0.5 w-full h-[2.5px] bg-[#A2EDD0] rounded-full"></span>
                </span>
              </span>
              <span className="text-[10px] sm:text-xs text-indigo-600 font-semibold block mt-1 tracking-tight">
                {TAGLINES[0]}
              </span>
            </div>
          </a>

          {/* Statutory Reference Tag */}
          <div className="hidden md:flex items-center gap-6 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200/60">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>FY 2025-26 &amp; FY 2026-27 Indian Tax Rules</span>
            </div>
          </div>

          {/* Owner Controls (Hidden for Public Visitors) */}
          {isOwnerModeEnabled && (
            <div className="flex items-center gap-2">
              {isAuthorized && (
                <button
                  onClick={handleLogoutAdmin}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 border border-slate-200/60 text-slate-500 hover:text-rose-600 transition-colors"
                  title="Log out of Admin session and hide console"
                >
                  <Lock size={12} />
                  <span className="hidden sm:inline">Lock Panel</span>
                </button>
              )}
              <button
                onClick={handleOpenAdminConsole}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-display transition-all ${
                  showAdmin
                    ? 'bg-rose-500 text-white shadow-sm hover:bg-rose-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/60'
                }`}
              >
                <Settings size={14} className={showAdmin ? 'animate-spin' : ''} />
                <span>{showAdmin ? 'Exit Owner Console' : 'Owner Control Panel'}</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        {/* Owner Panel */}
        <AnimatePresence>
          {showAdmin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <AdminPanel
                settings={settings}
                onSaveSettings={handleSaveSettings}
                leads={leads}
                onUpdateLeadStatus={handleUpdateLeadStatus}
                onDeleteLead={handleDeleteLead}
                affiliateClicks={affiliateClicks}
                simulatedViews={0}
                posts={posts}
                onAddPost={handleAddPost}
                onDeletePost={handleDeletePost}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary Site Navigation with Crawlable Anchor Links */}
        <nav aria-label="Primary Navigation" className="flex justify-center border-b border-slate-200 mb-8 font-sans">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <a
              href={getViewPath('calculator', calculatorType)}
              onClick={(e) => handleNavigateView('calculator', e)}
              className={`pb-4 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                currentView === 'calculator'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Calculator size={16} />
              <span>{settings.calculatorsTabName || 'Calculators'}</span>
            </a>
            <a
              href="/guides"
              onClick={(e) => handleNavigateView('blog', e, null)}
              className={`pb-4 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                currentView === 'blog'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <BookOpen size={16} />
              <span>{settings.blogTabName || 'Tax & Business Guides'}</span>
              <span className="bg-indigo-50 text-indigo-700 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                {posts.length}
              </span>
            </a>
            <a
              href="/about"
              onClick={(e) => handleNavigateView('about', e)}
              className={`pb-4 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                currentView === 'about'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>About</span>
            </a>
            <a
              href="/editorial-policy"
              onClick={(e) => handleNavigateView('editorial', e)}
              className={`pb-4 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                currentView === 'editorial'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Editorial Policy</span>
            </a>
            <a
              href="/contact"
              onClick={(e) => handleNavigateView('contact', e)}
              className={`pb-4 px-2 text-xs sm:text-sm font-semibold border-b-2 transition-all flex items-center gap-2 ${
                currentView === 'contact'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Contact</span>
            </a>
          </div>
        </nav>

        {currentView === 'about' ? (
          <AboutPage
            onNavigateHome={() => handleNavigateCalculator('gst')}
            onNavigateToView={(view) => handleNavigateView(view as ViewType)}
          />
        ) : currentView === 'contact' ? (
          <ContactPage
            onNavigateHome={() => handleNavigateCalculator('gst')}
            onNavigateToView={(view) => handleNavigateView(view as ViewType)}
          />
        ) : currentView === 'privacy' ? (
          <PrivacyPolicyPage
            onNavigateHome={() => handleNavigateCalculator('gst')}
            onNavigateToView={(view) => handleNavigateView(view as ViewType)}
          />
        ) : currentView === 'terms' ? (
          <TermsPage
            onNavigateHome={() => handleNavigateCalculator('gst')}
            onNavigateToView={(view) => handleNavigateView(view as ViewType)}
          />
        ) : currentView === 'disclaimer' ? (
          <DisclaimerPage
            onNavigateHome={() => handleNavigateCalculator('gst')}
            onNavigateToView={(view) => handleNavigateView(view as ViewType)}
          />
        ) : currentView === 'editorial' ? (
          <EditorialPolicyPage
            onNavigateHome={() => handleNavigateCalculator('gst')}
            onNavigateToView={(view) => handleNavigateView(view as ViewType)}
          />
        ) : currentView === 'calculator' ? (
          <>
            {/* Category Filter Bar */}
            <div className="max-w-4xl mx-auto mb-8 font-sans">
              <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-slate-100 rounded-2xl max-w-2xl mx-auto">
                <button
                  onClick={() => setActiveCategoryTab('all')}
                  className={`flex-1 py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                    activeCategoryTab === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <span>All Tools</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      activeCategoryTab === 'all'
                        ? 'bg-indigo-50 text-indigo-600 font-bold'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    9
                  </span>
                </button>
                <button
                  onClick={() => setActiveCategoryTab('tax')}
                  className={`flex-1 py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                    activeCategoryTab === 'tax'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Sparkles size={14} className="text-indigo-500" />
                  <span>Indian Tax</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      activeCategoryTab === 'tax'
                        ? 'bg-indigo-50 text-indigo-600 font-bold'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    4
                  </span>
                </button>
                <button
                  onClick={() => setActiveCategoryTab('business')}
                  className={`flex-1 py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                    activeCategoryTab === 'business'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <DollarSign size={14} className="text-emerald-500" />
                  <span>Business Finance</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      activeCategoryTab === 'business'
                        ? 'bg-indigo-50 text-indigo-600 font-bold'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    5
                  </span>
                </button>
                {isAuthorized && (
                  <button
                    onClick={() => setActiveCategoryTab('roadmap')}
                    className={`flex-1 py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                      activeCategoryTab === 'roadmap'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <Star size={14} className="text-amber-500" />
                    <span>Roadmap</span>
                  </button>
                )}
              </div>
            </div>

            {/* Crawlable Tool Selector Grid */}
            <div className="max-w-4xl mx-auto mb-10 font-sans">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategoryTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
                >
                  {/* Tax Tools */}
                  {(activeCategoryTab === 'all' || activeCategoryTab === 'tax') && (
                    <>
                      <a
                        href="/"
                        onClick={(e) => handleNavigateCalculator('gst', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'gst'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'gst' ? 'bg-indigo-500 text-white' : 'bg-indigo-50 text-indigo-600'
                            }`}
                          >
                            <Percent size={18} />
                          </div>
                          {calculatorType === 'gst' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">GST Calculator</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'gst' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Split CGST, SGST, and IGST across 0%, 5%, 12%, 18%, and 28% slabs.
                          </p>
                        </div>
                      </a>

                      <a
                        href="/calculators/income-tax"
                        onClick={(e) => handleNavigateCalculator('income-tax', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'income-tax'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'income-tax'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-indigo-50 text-indigo-600'
                            }`}
                          >
                            <Calculator size={18} />
                          </div>
                          {calculatorType === 'income-tax' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">Income Tax (FY 25-27)</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'income-tax' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Compare New vs. Old Tax Regimes with ₹75,000 standard deduction and Sec 87A rebate.
                          </p>
                        </div>
                      </a>

                      <a
                        href="/calculators/tds"
                        onClick={(e) => handleNavigateCalculator('tds', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'tds'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'tds' ? 'bg-indigo-500 text-white' : 'bg-indigo-50 text-indigo-600'
                            }`}
                          >
                            <ShieldAlert size={18} />
                          </div>
                          {calculatorType === 'tds' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">TDS (Sec 194J)</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'tds' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Calculate withholding tax on professional and technical fees excluding GST.
                          </p>
                        </div>
                      </a>

                      <a
                        href="/calculators/hra"
                        onClick={(e) => handleNavigateCalculator('hra', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'hra'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'hra' ? 'bg-indigo-500 text-white' : 'bg-indigo-50 text-indigo-600'
                            }`}
                          >
                            <Home size={18} />
                          </div>
                          {calculatorType === 'hra' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">HRA Exemption</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'hra' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Compute Section 10(13A) &amp; Rule 2A tax-exempt rent allowance limits.
                          </p>
                        </div>
                      </a>
                    </>
                  )}

                  {/* Business Finance Tools */}
                  {(activeCategoryTab === 'all' || activeCategoryTab === 'business') && (
                    <>
                      <a
                        href="/calculators/cost-plus"
                        onClick={(e) => handleNavigateCalculator('costplus', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'costplus'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'costplus'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-emerald-50 text-emerald-600'
                            }`}
                          >
                            <TrendingUp size={18} />
                          </div>
                          {calculatorType === 'costplus' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">Cost-Plus Pricing</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'costplus' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Calculate unit selling prices, cost markups, gross margins, and bulk tiers.
                          </p>
                        </div>
                      </a>

                      <a
                        href="/calculators/runway"
                        onClick={(e) => handleNavigateCalculator('runway', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'runway'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'runway'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-emerald-50 text-emerald-600'
                            }`}
                          >
                            <Calculator size={18} />
                          </div>
                          {calculatorType === 'runway' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">Cash Runway</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'runway' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Model gross vs. net monthly burn rate and projected zero-cash dates.
                          </p>
                        </div>
                      </a>

                      <a
                        href="/calculators/working-capital"
                        onClick={(e) => handleNavigateCalculator('working-capital', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'working-capital'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'working-capital'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-emerald-50 text-emerald-600'
                            }`}
                          >
                            <Calendar size={18} />
                          </div>
                          {calculatorType === 'working-capital' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">Working Capital Gap</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'working-capital' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Track DIO, DSO, DPO, and Cash Conversion Cycle liquidity gaps.
                          </p>
                        </div>
                      </a>

                      <a
                        href="/calculators/razorpay-fee"
                        onClick={(e) => handleNavigateCalculator('razorpay-fee', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'razorpay-fee'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'razorpay-fee'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-emerald-50 text-emerald-600'
                            }`}
                          >
                            <Coins size={18} />
                          </div>
                          {calculatorType === 'razorpay-fee' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">Gateway Fee &amp; Payout</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'razorpay-fee' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Calculate MDR fees, 18% GST on gateway charges, and net bank settlements.
                          </p>
                        </div>
                      </a>

                      <a
                        href="/calculators/gst-invoice"
                        onClick={(e) => handleNavigateCalculator('gst-invoice', e)}
                        className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between h-[140px] group ${
                          calculatorType === 'gst-invoice'
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                            : 'bg-white border-slate-100 text-slate-800 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div
                            className={`p-2 rounded-xl ${
                              calculatorType === 'gst-invoice'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-emerald-50 text-emerald-600'
                            }`}
                          >
                            <FileSpreadsheet size={18} />
                          </div>
                          {calculatorType === 'gst-invoice' && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="block font-bold text-sm">GST Invoice Generator</span>
                          <p
                            className={`text-[11px] mt-1 line-clamp-2 ${
                              calculatorType === 'gst-invoice' ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            Create itemized GST-compliant PDF invoices directly in your browser.
                          </p>
                        </div>
                      </a>
                    </>
                  )}

                  {/* Owner Roadmap Tab */}
                  {activeCategoryTab === 'roadmap' && isAuthorized && (
                    <>
                      <div className="text-left p-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col justify-between h-[140px]">
                        <div className="flex items-center justify-between w-full">
                          <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                            <TrendingUp size={18} />
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                            Planned
                          </span>
                        </div>
                        <div>
                          <span className="block font-bold text-sm text-slate-700">SIP &amp; Mutual Funds</span>
                          <p className="text-[11px] mt-1 text-slate-400 line-clamp-2">
                            Compound investment growth and XIRR return modeling.
                          </p>
                        </div>
                      </div>
                      <div className="text-left p-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col justify-between h-[140px]">
                        <div className="flex items-center justify-between w-full">
                          <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                            <Calendar size={18} />
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                            Planned
                          </span>
                        </div>
                        <div>
                          <span className="block font-bold text-sm text-slate-700">Loans &amp; Amortized EMI</span>
                          <p className="text-[11px] mt-1 text-slate-400 line-clamp-2">
                            Analyze business term loan, home loan, and working capital EMI schedules.
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Active Calculator Header & Workspace */}
            {calculatorType === 'gst' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <Sparkles size={12} className="text-indigo-600" />
                    CGST, SGST &amp; IGST Invoice Calculations
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {settings.gstTitle || CALCULATOR_META.gst.h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {settings.gstSubtitle || CALCULATOR_META.gst.intro}
                  </p>
                </div>
                <GstCalculator
                  onHistoryChange={handleAddCalculation}
                  savedCalculations={history}
                  onClearHistory={handleClearHistory}
                />
              </>
            )}

            {calculatorType === 'costplus' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <DollarSign size={12} className="text-indigo-600" />
                    Unit Costing &amp; Gross Margin Analysis
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {settings.costPlusTitle || CALCULATOR_META.costplus.h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {settings.costPlusSubtitle || CALCULATOR_META.costplus.intro}
                  </p>
                </div>
                <CostPlusCalculator
                  onHistoryChange={handleAddCostPlusCalculation}
                  savedCalculations={costPlusHistory}
                  onClearHistory={handleClearCostPlusHistory}
                  zohoLink={settings.zohoLink}
                />
              </>
            )}

            {calculatorType === 'income-tax' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <Sparkles size={12} className="text-indigo-600" />
                    FY 2025-26 &amp; FY 2026-27 Statutory Slabs
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {CALCULATOR_META['income-tax'].h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {CALCULATOR_META['income-tax'].intro}
                  </p>
                </div>
                <IncomeTaxCalculator
                  onNavigateToHra={() => {
                    handleNavigateCalculator('hra');
                    setTimeout(() => {
                      const el = document.getElementById('hra-calculator');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                  }}
                />
              </>
            )}

            {calculatorType === 'tds' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <ShieldCheck size={12} className="text-indigo-600" />
                    CBDT Circular 23/2017 Compliance
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {CALCULATOR_META.tds.h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {CALCULATOR_META.tds.intro}
                  </p>
                </div>
                <TdsCalculator />
              </>
            )}

            {calculatorType === 'hra' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <Home size={12} className="text-indigo-600" />
                    Rule 2A Salaried Tax Exemption
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {CALCULATOR_META.hra.h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {CALCULATOR_META.hra.intro}
                  </p>
                </div>
                <HraCalculator />
              </>
            )}

            {calculatorType === 'runway' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <DollarSign size={12} className="text-indigo-600" />
                    Burn Rate &amp; Liquidity Planning
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {CALCULATOR_META.runway.h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {CALCULATOR_META.runway.intro}
                  </p>
                </div>
                <RunwayCalculator
                  razorpayLink={settings.razorpayLink}
                  zohoLink={settings.zohoLink}
                />
              </>
            )}

            {calculatorType === 'working-capital' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <Calendar size={12} className="text-indigo-600" />
                    Cash Conversion Cycle &amp; Working Capital
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {CALCULATOR_META['working-capital'].h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {CALCULATOR_META['working-capital'].intro}
                  </p>
                </div>
                <WorkingCapitalCalculator
                  razorpayLink={settings.razorpayLink}
                  zohoLink={settings.zohoLink}
                />
              </>
            )}

            {calculatorType === 'razorpay-fee' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <Coins size={12} className="text-indigo-600" />
                    MDR Fees &amp; 18% GST Deduction Breakdown
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {CALCULATOR_META['razorpay-fee'].h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {CALCULATOR_META['razorpay-fee'].intro}
                  </p>
                </div>
                <RazorpayFeeCalculator
                  razorpayLink={settings.razorpayLink}
                  onTrackClick={handleTrackAffiliateClick}
                />
              </>
            )}

            {calculatorType === 'gst-invoice' && (
              <>
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 font-display text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    <FileSpreadsheet size={12} className="text-indigo-600" />
                    Rule 46 Compliant Browser Invoice Builder
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
                    {CALCULATOR_META['gst-invoice'].h1}
                  </h1>
                  <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {CALCULATOR_META['gst-invoice'].intro}
                  </p>
                </div>
                <GstInvoiceGenerator
                  razorpayLink={settings.razorpayLink}
                  onTrackClick={handleTrackAffiliateClick}
                />
              </>
            )}

            {/* Educational Companion Reference Guide & FAQs (Always Ahead of Partner Directory) */}
            <SnoopingSEO type={calculatorType} />

            {/* Related Editorial Handbooks Strip */}
            <section className="max-w-4xl mx-auto mt-14 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                    Further Reading
                  </span>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-0.5">
                    Related Statutory &amp; Compliance Guides
                  </h2>
                </div>
                <a
                  href="/guides"
                  onClick={(e) => handleNavigateView('blog', e, null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  <span>Browse all {posts.length} guides</span>
                  <ArrowRight size={14} />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedGuidesForCalculator.map((guide) => (
                  <a
                    key={guide.id}
                    href={`/guides/${guide.slug}`}
                    onClick={(e) => handleNavigateGuide(guide.slug, e)}
                    className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-sm transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                          {guide.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                          <Clock size={11} />
                          {guide.readTime}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-sm text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">
                        {guide.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                        {guide.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 mt-4">
                      Read Guide
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </a>
                ))}
              </div>
            </section>

            {/* Disclosed Accounting Software Directory */}
            {settings.showAffiliateSection !== false && (
              <AffiliateSection
                zohoLink={settings.zohoLink}
                vyaparLink={settings.vyaparLink}
                giddhLink={settings.giddhLink}
                tallyLink={settings.tallyLink}
                onTrackClick={handleTrackAffiliateClick}
              />
            )}

            {/* Optional Consultation Section */}
            {settings.showSponsorSection === true && (
              <ConsultationSection
                customConsultationLink={settings.customConsultationLink}
                onLeadSubmit={handleLeadSubmit}
                onTrackBooking={handleTrackSponsorBooking}
              />
            )}
          </>
        ) : (
          <BlogPage
            posts={posts}
            settings={settings}
            selectedSlug={currentBlogSlug}
            onSelectSlug={setCurrentBlogSlug}
            onNavigateToCalculator={(calc) => {
              handleNavigateCalculator(calc || 'gst');
            }}
          />
        )}
      </main>

      {/* Site Footer with Clean Crawlable Links */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-12 border-t border-slate-800 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
            {/* Column 1: Publisher Identity */}
            <div>
              <a
                href="/"
                onClick={(e) => handleNavigateCalculator('gst', e)}
                className="flex items-center gap-2.5 mb-4 w-fit"
              >
                <Logo variant="mark" size={30} />
                <span className="font-display font-bold text-white text-base tracking-tight leading-none">
                  simply
                  <span className="relative inline-block text-white">
                    tools
                    <span className="absolute left-0 -bottom-0.5 w-full h-[2.5px] bg-[#A2EDD0] rounded-full"></span>
                  </span>
                </span>
              </a>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                SimplyTools is an independent Indian financial calculator and compliance reference portal built for MSMEs, freelancers, startups, and salaried taxpayers. All calculations run locally in your browser.
              </p>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-emerald-400 font-mono">
                <ShieldCheck size={14} />
                <span>Aligned with CGST Act &amp; Income Tax Act</span>
              </div>
            </div>

            {/* Column 2: Financial Calculators */}
            <div>
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider mb-3">
                Calculators
              </h4>
              <ul className="space-y-2 text-[11px]">
                <li>
                  <a href="/" onClick={(e) => handleNavigateCalculator('gst', e)} className="hover:text-white transition-colors text-slate-300">
                    GST Calculator (CGST / SGST / IGST)
                  </a>
                </li>
                <li>
                  <a href="/calculators/income-tax" onClick={(e) => handleNavigateCalculator('income-tax', e)} className="hover:text-white transition-colors text-slate-300">
                    Income Tax Calculator (FY 2025-27)
                  </a>
                </li>
                <li>
                  <a href="/calculators/tds" onClick={(e) => handleNavigateCalculator('tds', e)} className="hover:text-white transition-colors text-slate-300">
                    TDS Calculator (Sec 194J / 194C)
                  </a>
                </li>
                <li>
                  <a href="/calculators/hra" onClick={(e) => handleNavigateCalculator('hra', e)} className="hover:text-white transition-colors text-slate-300">
                    HRA Exemption Calculator (Sec 10(13A))
                  </a>
                </li>
                <li>
                  <a href="/calculators/cost-plus" onClick={(e) => handleNavigateCalculator('costplus', e)} className="hover:text-white transition-colors text-slate-300">
                    Cost-Plus Pricing &amp; Margin Calculator
                  </a>
                </li>
                <li>
                  <a href="/calculators/runway" onClick={(e) => handleNavigateCalculator('runway', e)} className="hover:text-white transition-colors text-slate-300">
                    Startup Cash Runway &amp; Burn Rate
                  </a>
                </li>
                <li>
                  <a href="/calculators/working-capital" onClick={(e) => handleNavigateCalculator('working-capital', e)} className="hover:text-white transition-colors text-slate-300">
                    Working Capital Gap &amp; Cash Cycle
                  </a>
                </li>
                <li>
                  <a href="/calculators/razorpay-fee" onClick={(e) => handleNavigateCalculator('razorpay-fee', e)} className="hover:text-white transition-colors text-slate-300">
                    Payment Gateway Fee Calculator
                  </a>
                </li>
                <li>
                  <a href="/calculators/gst-invoice" onClick={(e) => handleNavigateCalculator('gst-invoice', e)} className="hover:text-white transition-colors text-slate-300">
                    Free GST Tax Invoice Generator
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Featured Compliance Guides */}
            <div>
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider mb-3">
                Popular Tax Guides
              </h4>
              <ul className="space-y-2 text-[11px]">
                <li>
                  <a
                    href="/guides/gst-return-filing-calendar-gstr-1-gstr-3b-due-dates"
                    onClick={(e) => handleNavigateGuide('gst-return-filing-calendar-gstr-1-gstr-3b-due-dates', e)}
                    className="hover:text-white transition-colors text-slate-300"
                  >
                    GST Return Filing Calendar (GSTR-1 &amp; 3B)
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/gst-input-tax-credit-guide-gstr-2b-reconciliation"
                    onClick={(e) => handleNavigateGuide('gst-input-tax-credit-guide-gstr-2b-reconciliation', e)}
                    className="hover:text-white transition-colors text-slate-300"
                  >
                    GST Input Tax Credit &amp; GSTR-2B Guide
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/salaried-employee-tax-optimization-old-vs-new-regime"
                    onClick={(e) => handleNavigateGuide('salaried-employee-tax-optimization-old-vs-new-regime', e)}
                    className="hover:text-white transition-colors text-slate-300"
                  >
                    Old vs. New Tax Regime Break-Even Analysis
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/presumptive-taxation-section-44ad-44ada-freelancers-small-business"
                    onClick={(e) => handleNavigateGuide('presumptive-taxation-section-44ad-44ada-freelancers-small-business', e)}
                    className="hover:text-white transition-colors text-slate-300"
                  >
                    Section 44AD &amp; 44ADA Presumptive Taxation
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/msme-section-43bh-45-day-payment-rule-working-capital-guide"
                    onClick={(e) => handleNavigateGuide('msme-section-43bh-45-day-payment-rule-working-capital-guide', e)}
                    className="hover:text-white transition-colors text-slate-300"
                  >
                    MSME Section 43B(h) 45-Day Payment Rule
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/gst-invoice-rules-2026"
                    onClick={(e) => handleNavigateGuide('gst-invoice-rules-2026', e)}
                    className="hover:text-white transition-colors text-slate-300"
                  >
                    GST Invoice Rules &amp; Rule 46 Checklist
                  </a>
                </li>
                <li>
                  <a
                    href="/guides"
                    onClick={(e) => handleNavigateView('blog', e, null)}
                    className="hover:text-white transition-colors text-indigo-400 font-semibold"
                  >
                    View All {posts.length} Guides →
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Policies & Editorial Transparency */}
            <div>
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider mb-3">
                About &amp; Policies
              </h4>
              <ul className="space-y-2 text-[11px]">
                <li>
                  <a href="/about" onClick={(e) => handleNavigateView('about', e)} className="hover:text-white transition-colors text-slate-300">
                    About SimplyTools
                  </a>
                </li>
                <li>
                  <a href="/editorial-policy" onClick={(e) => handleNavigateView('editorial', e)} className="hover:text-white transition-colors text-slate-300">
                    Editorial &amp; Fact-Checking Policy
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNavigateView('contact', e)} className="hover:text-white transition-colors text-slate-300">
                    Contact &amp; Corrections Desk
                  </a>
                </li>
                <li>
                  <a href="/privacy" onClick={(e) => handleNavigateView('privacy', e)} className="hover:text-white transition-colors text-slate-300">
                    Privacy Policy &amp; Cookie Notice
                  </a>
                </li>
                <li>
                  <a href="/terms" onClick={(e) => handleNavigateView('terms', e)} className="hover:text-white transition-colors text-slate-300">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/disclaimer" onClick={(e) => handleNavigateView('disclaimer', e)} className="hover:text-white transition-colors text-slate-300">
                    Financial &amp; Tax Disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4">
            <span className="text-[11px] text-slate-500">
              {settings.footerText || DEFAULT_FOOTER_TEXT}
            </span>
            <div className="flex flex-wrap gap-3 text-[11px] font-medium items-center justify-center">
              <a href="/about" onClick={(e) => handleNavigateView('about', e)} className="text-slate-400 hover:text-indigo-400 transition-colors underline">
                About
              </a>
              <span className="text-slate-700">•</span>
              <a href="/contact" onClick={(e) => handleNavigateView('contact', e)} className="text-slate-400 hover:text-indigo-400 transition-colors underline">
                Contact
              </a>
              <span className="text-slate-700">•</span>
              <a href="/privacy" onClick={(e) => handleNavigateView('privacy', e)} className="text-slate-400 hover:text-indigo-400 transition-colors underline">
                Privacy Policy
              </a>
              <span className="text-slate-700">•</span>
              <a href="/terms" onClick={(e) => handleNavigateView('terms', e)} className="text-slate-400 hover:text-indigo-400 transition-colors underline">
                Terms
              </a>
              <span className="text-slate-700">•</span>
              <a href="/disclaimer" onClick={(e) => handleNavigateView('disclaimer', e)} className="text-slate-400 hover:text-indigo-400 transition-colors underline">
                Disclaimer
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Owner Passcode Modal */}
      <AnimatePresence>
        {passcodeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setPasscodeModalOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 p-6 z-10 overflow-hidden"
            >
              <button
                onClick={() => setPasscodeModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center mt-2">
                <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mb-4 border border-indigo-100">
                  <Lock size={22} />
                </div>

                <h3 className="font-display font-bold text-slate-900 text-lg">
                  Owner Passcode Required
                </h3>
                <p className="text-slate-500 text-xs mt-1.5 max-w-xs leading-relaxed">
                  Enter your site administrator passcode to open the editorial and configuration panel.
                </p>

                <form onSubmit={handleVerifyPasscode} className="w-full mt-6 space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 text-left uppercase tracking-wider mb-1.5">
                      Admin Passcode
                    </label>
                    <input
                      type="password"
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-center font-mono tracking-widest text-slate-800 text-sm"
                      autoFocus
                    />
                    {passcodeError && (
                      <span className="block text-rose-500 text-[11px] font-medium mt-1.5 text-left">
                        {passcodeError}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-colors"
                  >
                    <Unlock size={14} />
                    Unlock Console
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {legalModalOpen && <LegalModal isOpen={legalModalOpen} onClose={() => setLegalModalOpen(false)} />}
      </AnimatePresence>

      {/* Cookie Notice Banner */}
      <AnimatePresence>
        {!cookieConsent && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl z-40"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shrink-0 mt-0.5">
                <ShieldCheck size={16} />
              </div>
              <div className="flex-1">
                <h4 className="font-display font-bold text-white text-xs">Cookie &amp; Privacy Notice</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  SimplyTools stores your calculator preferences locally and uses Google AdSense cookies to keep these utilities free. Review details in our{' '}
                  <a
                    href="/privacy"
                    onClick={(e) => {
                      setCookieConsent(true);
                      localStorage.setItem('gst_cookie_consent', 'true');
                      handleNavigateView('privacy', e);
                    }}
                    className="text-indigo-400 hover:underline inline font-semibold"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={() => {
                      setCookieConsent(true);
                      localStorage.setItem('gst_cookie_consent', 'true');
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg shadow-sm transition-colors active:scale-95"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => {
                      setCookieConsent(true);
                      localStorage.setItem('gst_cookie_consent', 'true');
                    }}
                    className="text-slate-400 hover:text-slate-200 text-[11px] font-medium px-2 py-1.5 transition-colors"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
