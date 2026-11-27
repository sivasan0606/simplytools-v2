import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import { COMPREHENSIVE_BLOG_POSTS } from '../src/data/blogPosts';
import {
  SITE_ORIGIN,
  CALCULATOR_META,
  STATIC_PAGE_META,
  CalculatorType,
} from '../src/data/siteRoutes';
import type { BlogPost } from '../src/types';

const BUILD_DATE = '2026-11-26';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(input: string): string {
  return escapeHtml(input).replace(/\n/g, ' ');
}

function formatInlineMarkdown(text: string): string {
  let out = escapeHtml(text);
  // Markdown links [label](url)
  out = out.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer sponsored" style="color:#4338ca;text-decoration:underline;font-weight:600;">$1</a>'
  );
  // Bold **text**
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic *text*
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  // Inline code `code`
  out = out.replace(
    /`([^`]+)`/g,
    '<code style="background:#f1f5f9;padding:2px 5px;border-radius:4px;font-family:monospace;font-size:13px;">$1</code>'
  );
  return out;
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.split('\n');
  const htmlParts: string[] = [];
  let inUl = false;
  let inOl = false;
  let tableRows: string[] = [];

  const flushLists = () => {
    if (inUl) {
      htmlParts.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      htmlParts.push('</ol>');
      inOl = false;
    }
  };

  const flushTable = () => {
    if (tableRows.length === 0) return;
    const rows = tableRows
      .filter((r) => !/^\|[\s\-:|]+\|$/.test(r.trim()))
      .map((r) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim())
      );

    if (rows.length > 0) {
      const [header, ...body] = rows;
      htmlParts.push(
        '<div style="overflow-x:auto;margin:18px 0;"><table style="width:100%;border-collapse:collapse;font-size:13px;border:1px solid #e2e8f0;">'
      );
      htmlParts.push('<thead><tr style="background:#f8fafc;">');
      for (const cell of header) {
        htmlParts.push(
          `<th style="text-align:left;padding:10px 12px;border-bottom:1px solid #cbd5e1;font-weight:700;color:#0f172a;">${formatInlineMarkdown(cell)}</th>`
        );
      }
      htmlParts.push('</tr></thead><tbody>');
      for (const row of body) {
        htmlParts.push('<tr>');
        for (const cell of row) {
          htmlParts.push(
            `<td style="padding:9px 12px;border-bottom:1px solid #e2e8f0;color:#334155;">${formatInlineMarkdown(cell)}</td>`
          );
        }
        htmlParts.push('</tr>');
      }
      htmlParts.push('</tbody></table></div>');
    }
    tableRows = [];
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushLists();
      tableRows.push(trimmed);
      continue;
    } else if (tableRows.length > 0) {
      flushTable();
    }

    if (!trimmed) {
      flushLists();
      continue;
    }

    // Skip custom token blocks like [AFFILIATE_BANNER:...] if ever present
    if (/^\[[A-Z0-9_:-]+\]$/.test(trimmed)) {
      flushLists();
      continue;
    }

    if (trimmed.startsWith('### ')) {
      flushLists();
      htmlParts.push(
        `<h3 style="font-size:18px;font-weight:700;color:#0f172a;margin:22px 0 8px 0;">${formatInlineMarkdown(trimmed.slice(4))}</h3>`
      );
    } else if (trimmed.startsWith('## ')) {
      flushLists();
      htmlParts.push(
        `<h2 style="font-size:21px;font-weight:700;color:#0f172a;margin:28px 0 10px 0;border-bottom:1px solid #f1f5f9;padding-bottom:6px;">${formatInlineMarkdown(trimmed.slice(3))}</h2>`
      );
    } else if (trimmed.startsWith('# ')) {
      flushLists();
      htmlParts.push(
        `<h2 style="font-size:22px;font-weight:700;color:#0f172a;margin:28px 0 10px 0;">${formatInlineMarkdown(trimmed.slice(2))}</h2>`
      );
    } else if (trimmed.startsWith('> ')) {
      flushLists();
      htmlParts.push(
        `<blockquote style="background:#f1f5f9;border-left:4px solid #4f46e5;padding:12px 16px;margin:16px 0;border-radius:0 8px 8px 0;color:#334155;font-size:14px;">${formatInlineMarkdown(trimmed.slice(2))}</blockquote>`
      );
    } else if (/^[-*•]\s+/.test(trimmed)) {
      if (inOl) {
        htmlParts.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        htmlParts.push('<ul style="padding-left:22px;margin:12px 0;font-size:14px;color:#334155;line-height:1.75;">');
        inUl = true;
      }
      htmlParts.push(`<li style="margin-bottom:6px;">${formatInlineMarkdown(trimmed.replace(/^[-*•]\s+/, ''))}</li>`);
    } else if (/^\d+\.\s+/.test(trimmed)) {
      if (inUl) {
        htmlParts.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        htmlParts.push('<ol style="padding-left:22px;margin:12px 0;font-size:14px;color:#334155;line-height:1.75;">');
        inOl = true;
      }
      htmlParts.push(`<li style="margin-bottom:6px;">${formatInlineMarkdown(trimmed.replace(/^\d+\.\s+/, ''))}</li>`);
    } else {
      flushLists();
      htmlParts.push(
        `<p style="font-size:15px;color:#334155;margin:0 0 14px 0;line-height:1.75;">${formatInlineMarkdown(trimmed)}</p>`
      );
    }
  }

  flushLists();
  flushTable();
  return htmlParts.join('\n');
}

function renderSharedShell(innerMainHtml: string): string {
  return `
      <div style="padding: 28px 20px; max-width: 860px; margin: 0 auto; font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.65;">
        <header style="margin-bottom: 28px; border-bottom: 1px solid #e2e8f0; padding-bottom: 18px;">
          <a href="/" style="font-size: 22px; font-weight: 700; color: #5A39D0; text-decoration: none;">SimplyTools</a>
          <p style="font-size: 13px; color: #475569; margin: 4px 0 14px 0;">Indian Financial Calculators &amp; Statutory Compliance Guides</p>
          <nav style="display: flex; flex-wrap: wrap; gap: 14px; font-size: 13px; font-weight: 600;">
            <a href="/" style="color: #334155; text-decoration: none;">GST Calculator</a>
            <a href="/calculators/income-tax" style="color: #334155; text-decoration: none;">Income Tax</a>
            <a href="/calculators/tds" style="color: #334155; text-decoration: none;">TDS (194J)</a>
            <a href="/calculators/hra" style="color: #334155; text-decoration: none;">HRA Exemption</a>
            <a href="/calculators/cost-plus" style="color: #334155; text-decoration: none;">Cost-Plus Margin</a>
            <a href="/calculators/runway" style="color: #334155; text-decoration: none;">Cash Runway</a>
            <a href="/calculators/working-capital" style="color: #334155; text-decoration: none;">Working Capital</a>
            <a href="/calculators/razorpay-fee" style="color: #334155; text-decoration: none;">Gateway Fees</a>
            <a href="/calculators/gst-invoice" style="color: #334155; text-decoration: none;">GST Invoice</a>
            <a href="/guides" style="color: #4338ca; text-decoration: none;">All ${COMPREHENSIVE_BLOG_POSTS.length} Guides</a>
          </nav>
        </header>
        <main>${innerMainHtml}</main>
        <footer style="margin-top: 36px; border-top: 1px solid #e2e8f0; padding-top: 18px; font-size: 13px; color: #64748b;">
          <p style="margin: 0 0 10px 0;"><strong>SimplyTools.in</strong> — Independent Indian Financial Calculators &amp; Tax Compliance Guides.</p>
          <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 10px;">
            <a href="/about" style="color: #475569;">About Us</a>
            <a href="/editorial-policy" style="color: #475569;">Editorial Policy</a>
            <a href="/contact" style="color: #475569;">Contact</a>
            <a href="/privacy" style="color: #475569;">Privacy Policy</a>
            <a href="/terms" style="color: #475569;">Terms of Service</a>
            <a href="/disclaimer" style="color: #475569;">Disclaimer</a>
          </div>
          <p style="margin: 0; font-size: 12px; color: #94a3b8;">© 2026 SimplyTools.in. Aligned with CGST Act, 2017 and Income Tax Act, 1961.</p>
        </footer>
      </div>`;
}

function buildHtmlDocument(
  template: string,
  opts: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogType?: 'website' | 'article';
    ogImage?: string;
    jsonLdScripts: string[];
    bodyHtml: string;
  }
): string {
  let html = template;
  const safeTitle = escapeHtml(opts.title);
  const safeDesc = escapeAttr(opts.description);
  const safeCanonical = escapeAttr(opts.canonicalUrl);
  const ogType = opts.ogType || 'website';

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  if (opts.ogImage) {
    const safeImg = escapeAttr(opts.ogImage);
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${safeImg}" />`
    );
    html = html.replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${safeImg}" />`
    );
  }

  const jsonLdBlock = opts.jsonLdScripts
    .map((script) => `<script type="application/ld+json">\n${script}\n</script>`)
    .join('\n    ');

  html = html.replace(
    /<!-- PAGE_JSONLD_START -->[\s\S]*?<!-- PAGE_JSONLD_END -->/,
    `<!-- PAGE_JSONLD_START -->\n    ${jsonLdBlock}\n    <!-- PAGE_JSONLD_END -->`
  );

  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<script/,
    `<div id="root">${opts.bodyHtml}\n    </div>\n    <script`
  );

  return html;
}

function writeRouteHtml(distDir: string, routePath: string, html: string) {
  const cleanRoute = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const targetDir = cleanRoute ? path.join(distDir, cleanRoute) : distDir;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
}

function renderCalculatorBody(calcId: CalculatorType): string {
  const meta = CALCULATOR_META[calcId];
  const related = COMPREHENSIVE_BLOG_POSTS.filter((p) => p.relatedCalculator === calcId).slice(0, 3);
  const formulaHtml = meta.formulas
    .map(
      (f) =>
        `<div style="margin-bottom:10px;"><strong>${escapeHtml(f.label)}:</strong><br /><code style="font-family:monospace;font-size:13px;">${escapeHtml(f.equation)}</code></div>`
    )
    .join('');
  const highlightsHtml = meta.highlights
    .map((h) => `<li style="margin-bottom:6px;">${escapeHtml(h)}</li>`)
    .join('');
  const relatedHtml = related
    .map(
      (g) =>
        `<li style="margin-bottom:8px;"><a href="/guides/${escapeAttr(g.slug)}" style="color:#4338ca;font-weight:600;">${escapeHtml(g.title)}</a> — ${escapeHtml(g.excerpt)}</li>`
    )
    .join('');

  return renderSharedShell(`
    <article>
      <p style="font-size:12px;color:#4f46e5;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;margin:0 0 8px 0;">SimplyTools Interactive Calculator</p>
      <h1 style="font-size:28px;font-weight:700;color:#0f172a;margin:0 0 12px 0;">${escapeHtml(meta.h1)}</h1>
      <p style="font-size:15px;color:#334155;margin:0 0 20px 0;">${escapeHtml(meta.intro)}</p>
      <section style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:18px;margin-bottom:22px;">
        <h2 style="font-size:17px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">Statutory Formulas Used</h2>
        ${formulaHtml}
      </section>
      <section style="margin-bottom:24px;">
        <h2 style="font-size:18px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">Key Capabilities &amp; Statutory Alignment</h2>
        <ul style="padding-left:20px;font-size:14px;color:#334155;">${highlightsHtml}</ul>
      </section>
      ${
        related.length > 0
          ? `<section style="border-top:1px solid #e2e8f0;padding-top:20px;">
              <h2 style="font-size:18px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">Related Compliance Guides</h2>
              <ul style="padding-left:20px;font-size:14px;color:#334155;line-height:1.7;">${relatedHtml}</ul>
            </section>`
          : ''
      }
    </article>
  `);
}

function renderGuidesIndexBody(): string {
  const cards = COMPREHENSIVE_BLOG_POSTS.map(
    (post) => `
      <article style="border-bottom:1px solid #e2e8f0;padding:18px 0;">
        <p style="font-size:11px;font-weight:700;color:#4f46e5;text-transform:uppercase;margin:0 0 4px 0;">${escapeHtml(post.category)} · ${escapeHtml(post.readTime)} · Updated ${escapeHtml(post.updatedAt || post.publishedAt)}</p>
        <h2 style="font-size:19px;font-weight:700;margin:0 0 6px 0;">
          <a href="/guides/${escapeAttr(post.slug)}" style="color:#0f172a;text-decoration:none;">${escapeHtml(post.title)}</a>
        </h2>
        <p style="font-size:14px;color:#475569;margin:0 0 8px 0;">${escapeHtml(post.excerpt)}</p>
        <a href="/guides/${escapeAttr(post.slug)}" style="font-size:13px;font-weight:600;color:#4338ca;">Read full guide →</a>
      </article>`
  ).join('\n');

  return renderSharedShell(`
    <section>
      <h1 style="font-size:28px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">Indian Tax, GST &amp; Business Finance Guides</h1>
      <p style="font-size:15px;color:#334155;margin:0 0 22px 0;">
        In-depth handbooks authored by the SimplyTools Tax Resource Desk with statutory section citations, worked rupee calculations, and practical filing checklists for Indian MSMEs, freelancers, startups, and salaried taxpayers.
      </p>
      ${cards}
    </section>
  `);
}

function renderGuideArticleBody(post: BlogPost): string {
  const companion = post.relatedCalculator
    ? CALCULATOR_META[post.relatedCalculator as CalculatorType]
    : CALCULATOR_META.gst;

  const related = COMPREHENSIVE_BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : b.category === post.category ? 1 : 0))
    .slice(0, 3);

  const relatedHtml = related
    .map(
      (r) =>
        `<li style="margin-bottom:8px;"><a href="/guides/${escapeAttr(r.slug)}" style="color:#4338ca;font-weight:600;">${escapeHtml(r.title)}</a></li>`
    )
    .join('');

  return renderSharedShell(`
    <article>
      <nav aria-label="Breadcrumb" style="font-size:12px;color:#64748b;margin-bottom:14px;">
        <a href="/" style="color:#4338ca;">Home</a> / <a href="/guides" style="color:#4338ca;">Guides</a> / <span>${escapeHtml(post.category)}</span>
      </nav>
      <p style="font-size:12px;font-weight:700;color:#4f46e5;text-transform:uppercase;margin:0 0 6px 0;">${escapeHtml(post.category)} · ${escapeHtml(post.readTime)}</p>
      <h1 style="font-size:28px;font-weight:700;color:#0f172a;margin:0 0 10px 0;line-height:1.25;">${escapeHtml(post.title)}</h1>
      <p style="font-size:13px;color:#64748b;margin:0 0 22px 0;">
        By <strong>${escapeHtml(post.author)}</strong> · Published ${escapeHtml(post.publishedAt)} · Last Reviewed ${escapeHtml(post.updatedAt || post.publishedAt)}
      </p>
      <p style="font-size:16px;color:#334155;font-weight:500;margin:0 0 22px 0;">${escapeHtml(post.excerpt)}</p>
      <div>${markdownToHtml(post.content)}</div>
      <section style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:10px;padding:18px;margin-top:28px;">
        <h2 style="font-size:17px;font-weight:700;color:#1e1b4b;margin:0 0 6px 0;">Try the Companion Utility: ${escapeHtml(companion.shortName)}</h2>
        <p style="font-size:14px;color:#3730a3;margin:0 0 10px 0;">${escapeHtml(companion.intro)}</p>
        <a href="${escapeAttr(companion.path)}" style="color:#4338ca;font-weight:700;font-size:14px;">Open ${escapeHtml(companion.shortName)} →</a>
      </section>
      <section style="margin-top:28px;border-top:1px solid #e2e8f0;padding-top:18px;">
        <h2 style="font-size:18px;font-weight:700;color:#0f172a;margin:0 0 10px 0;">Related Tax &amp; Business Guides</h2>
        <ul style="padding-left:20px;font-size:14px;color:#334155;">${relatedHtml}</ul>
      </section>
    </article>
  `);
}

function renderStaticPageBody(view: keyof typeof STATIC_PAGE_META): string {
  const meta = STATIC_PAGE_META[view];
  const copyByView: Record<keyof typeof STATIC_PAGE_META, string> = {
    about: `
      <p>SimplyTools (simplytools.in) is an independent financial engineering and tax compliance portal designed for Indian MSMEs, freelancers, startup founders, and salaried taxpayers.</p>
      <h2>What We Build</h2>
      <p>We maintain nine browser-based calculation tools covering GST (CGST/SGST/IGST), FY 2025-26 &amp; FY 2026-27 Income Tax regime comparison, Section 194J/194C TDS, Section 10(13A) HRA exemption, Cost-Plus pricing margins, Startup Cash Runway, Working Capital Gap, Payment Gateway Fees, and GST Tax Invoice PDF generation—paired with 18 detailed statutory reference guides.</p>
      <h2>Privacy-First Local Computation</h2>
      <p>Every calculation runs locally inside your browser. SimplyTools does not require account registration and never stores your salary, turnover, or invoice figures on external servers.</p>
      <h2>Editorial Verification &amp; Official Sources</h2>
      <p>Our formulas and guides are cross-checked against the Central Goods and Services Tax (CGST) Act, 2017, the Income Tax Act, 1961, CBDT circulars, and official notifications published on gst.gov.in, incometax.gov.in, and cbic-gst.gov.in.</p>
    `,
    contact: `
      <p>We welcome statutory correction notices, bug reports, calculator suggestions, and editorial inquiries from taxpayers, business owners, and Chartered Accountants across India.</p>
      <h2>Direct Editorial &amp; Support Email</h2>
      <p>Email: <a href="mailto:sivasan0606@gmail.com" style="color:#4338ca;font-weight:600;">sivasan0606@gmail.com</a></p>
      <p>We typically respond within 24–48 business hours (Monday to Friday, IST). When reporting a statutory update, please cite the relevant Finance Act clause, CBIC notification number, or CBDT circular so our editorial desk can audit and update the affected calculator promptly.</p>
    `,
    privacy: `
      <p>Effective Date: November 26, 2026. SimplyTools (simplytools.in) is committed to protecting visitor privacy in alignment with India's Digital Personal Data Protection (DPDP) Act, 2023.</p>
      <h2>Local Browser Processing</h2>
      <p>All numeric inputs entered into our GST, Income Tax, TDS, HRA, Runway, Working Capital, and Invoice tools are computed locally on your device. Recent history preferences are stored strictly inside your browser's localStorage and are never uploaded to our servers.</p>
      <h2>Google AdSense &amp; Cookies</h2>
      <p>SimplyTools uses Google AdSense to serve ads that keep our tools free. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this or other websites. Visitors may opt out of personalized advertising through Google Ads Settings or AboutAds.info.</p>
      <h2>Contact for Data Inquiries</h2>
      <p>For any privacy questions or data deletion requests, contact <a href="mailto:sivasan0606@gmail.com" style="color:#4338ca;">sivasan0606@gmail.com</a>.</p>
    `,
    terms: `
      <p>Last Updated: November 26, 2026. By accessing SimplyTools (simplytools.in), you agree to use our calculators and guides for informational, educational, and preliminary planning purposes.</p>
      <h2>No Professional Advisory Relationship</h2>
      <p>SimplyTools is an independent software and informational publisher, not a Chartered Accountancy firm or legal practice. Before filing statutory returns (GSTR-1, GSTR-3B, ITR, or TDS returns), always verify calculations against official government portals or a practicing Chartered Accountant.</p>
      <h2>External Software Links</h2>
      <p>Some outbound links in our software directory are disclosed partner links. We maintain full editorial independence and are not responsible for the uptime, security, or billing practices of external third-party platforms.</p>
    `,
    disclaimer: `
      <p>Last Updated: November 26, 2026. All calculators, formulas, tax slabs, and editorial guides on SimplyTools.in are provided strictly for educational and preliminary estimation purposes.</p>
      <h2>Statutory Changes</h2>
      <p>Indian indirect tax (GST) and direct tax (Income Tax, TDS) provisions are amended regularly via Union Budgets, GST Council recommendations, CBIC notifications, and CBDT circulars. Verify final compliance filings on <a href="https://www.gst.gov.in/" rel="noopener noreferrer" style="color:#4338ca;">gst.gov.in</a> and <a href="https://www.incometax.gov.in/" rel="noopener noreferrer" style="color:#4338ca;">incometax.gov.in</a>.</p>
      <h2>Partner Link Disclosure</h2>
      <p>SimplyTools participates in disclosed software partner programs (such as Zoho Books, Vyapar, Giddh, and Razorpay). Partner relationships never alter our statutory formulas or objective feature comparisons.</p>
    `,
    editorial: `
      <p>Last Updated: November 26, 2026. Every calculator and guide published on SimplyTools undergoes a structured verification process before publication and periodic review after every Union Budget and GST Council meeting.</p>
      <h2>Primary Statutory Sources</h2>
      <ul>
        <li>Central Board of Indirect Taxes and Customs (CBIC) — CGST Act, 2017 &amp; CGST Rules (cbic-gst.gov.in)</li>
        <li>GST Portal — Filing calendars, advisory circulars &amp; GSTR-2B schema (gst.gov.in)</li>
        <li>Income Tax Department / CBDT — Finance Acts, Section 115BAC slabs &amp; TDS circulars (incometax.gov.in)</li>
        <li>Reserve Bank of India (RBI) — Payment aggregator &amp; merchant settlement guidelines (rbi.org.in)</li>
      </ul>
      <h2>Corrections Policy</h2>
      <p>Every article carries a visible "Last Reviewed" date. If a statutory threshold or slab changes, we update both the calculator formula and the corresponding editorial guide promptly. Report any discrepancy to <a href="mailto:sivasan0606@gmail.com" style="color:#4338ca;">sivasan0606@gmail.com</a>.</p>
    `,
  };

  return renderSharedShell(`
    <article>
      <nav aria-label="Breadcrumb" style="font-size:12px;color:#64748b;margin-bottom:14px;">
        <a href="/" style="color:#4338ca;">Home</a> / <span>${escapeHtml(meta.h1)}</span>
      </nav>
      <h1 style="font-size:28px;font-weight:700;color:#0f172a;margin:0 0 14px 0;">${escapeHtml(meta.h1)}</h1>
      <div style="font-size:15px;color:#334155;line-height:1.75;">${copyByView[view]}</div>
    </article>
  `);
}

export function prerenderPlugin(): Plugin {
  return {
    name: 'simplytools-static-prerender',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf-8');
      const sitemapUrls: { loc: string; changefreq: string; priority: string }[] = [
        { loc: `${SITE_ORIGIN}/`, changefreq: 'weekly', priority: '1.0' },
      ];

      // 1. Pre-render all 8 sub-calculator routes (/calculators/*)
      for (const calc of Object.values(CALCULATOR_META)) {
        if (calc.id === 'gst') continue; // root '/' is already dist/index.html
        const canonicalUrl = `${SITE_ORIGIN}${calc.path}`;
        const webAppLd = JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: calc.title,
            url: canonicalUrl,
            description: calc.description,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          },
          null,
          2
        );
        const breadcrumbLd = JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: calc.shortName, item: canonicalUrl },
            ],
          },
          null,
          2
        );

        const html = buildHtmlDocument(template, {
          title: calc.title,
          description: calc.description,
          canonicalUrl,
          ogType: 'website',
          jsonLdScripts: [webAppLd, breadcrumbLd],
          bodyHtml: renderCalculatorBody(calc.id),
        });
        writeRouteHtml(distDir, calc.path, html);
        sitemapUrls.push({ loc: canonicalUrl, changefreq: 'monthly', priority: '0.9' });
      }

      // 2. Pre-render /guides index
      const guidesUrl = `${SITE_ORIGIN}/guides`;
      const guidesCollectionLd = JSON.stringify(
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Indian Tax, GST & Business Finance Guides – SimplyTools',
          url: guidesUrl,
          description:
            'In-depth Indian GST, Income Tax, TDS, HRA, e-invoicing, and working capital compliance guides with worked rupee examples.',
        },
        null,
        2
      );
      writeRouteHtml(
        distDir,
        '/guides',
        buildHtmlDocument(template, {
          title: 'Tax, GST & Business Finance Guides – SimplyTools',
          description:
            'In-depth Indian GST, Income Tax, TDS, HRA, e-invoicing, and working capital guides with statutory references and worked rupee examples.',
          canonicalUrl: guidesUrl,
          ogType: 'website',
          jsonLdScripts: [guidesCollectionLd],
          bodyHtml: renderGuidesIndexBody(),
        })
      );
      sitemapUrls.push({ loc: guidesUrl, changefreq: 'weekly', priority: '0.9' });

      // 3. Pre-render all 18 individual guide pages (/guides/<slug>)
      for (const post of COMPREHENSIVE_BLOG_POSTS) {
        const canonicalUrl = `${SITE_ORIGIN}/guides/${post.slug}`;
        const articleLd = JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            author: { '@type': 'Organization', name: post.author },
            publisher: {
              '@type': 'Organization',
              name: 'SimplyTools',
              logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/favicon.svg` },
            },
            datePublished: post.publishedAt,
            dateModified: post.updatedAt || post.publishedAt,
            mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
          },
          null,
          2
        );
        const breadcrumbLd = JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Guides', item: guidesUrl },
              { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
            ],
          },
          null,
          2
        );

        const html = buildHtmlDocument(template, {
          title: `${post.title} – SimplyTools`,
          description: post.excerpt,
          canonicalUrl,
          ogType: 'article',
          jsonLdScripts: [articleLd, breadcrumbLd],
          bodyHtml: renderGuideArticleBody(post),
        });
        writeRouteHtml(distDir, `/guides/${post.slug}`, html);
        sitemapUrls.push({ loc: canonicalUrl, changefreq: 'monthly', priority: '0.8' });
      }

      // 4. Pre-render all 6 publisher transparency & policy pages
      for (const [viewKey, meta] of Object.entries(STATIC_PAGE_META)) {
        const canonicalUrl = `${SITE_ORIGIN}${meta.path}`;
        const pageLd = JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: meta.title,
            url: canonicalUrl,
            description: meta.description,
          },
          null,
          2
        );
        const html = buildHtmlDocument(template, {
          title: meta.title,
          description: meta.description,
          canonicalUrl,
          ogType: 'website',
          jsonLdScripts: [pageLd],
          bodyHtml: renderStaticPageBody(viewKey as keyof typeof STATIC_PAGE_META),
        });
        writeRouteHtml(distDir, meta.path, html);
        sitemapUrls.push({ loc: canonicalUrl, changefreq: 'monthly', priority: '0.6' });
      }

      // 5. Write synchronized dist/sitemap.xml
      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...sitemapUrls.map(
          (u) =>
            `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
        ),
        '</urlset>',
        '',
      ].join('\n');

      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    },
  };
}
