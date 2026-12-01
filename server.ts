import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  calculateEstimate,
  DEFAULT_PRICING_CONFIG,
  formatCAD,
  type CleaningFrequency,
  type CleaningType,
  type PropertyType,
} from './src/shared/pricing.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IS_PROD = process.env.NODE_ENV === 'production';
const PORT = IS_PROD ? Number(process.env.PORT) || 3000 : 3000;

// Sliding-window in-memory rate limiter per IP
interface RateBucket {
  timestamps: number[];
}
const rateBuckets = new Map<string, RateBucket>();
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 12;

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip) || { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < RATE_WINDOW_MS);
  if (bucket.timestamps.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, bucket);
    return true;
  }
  bucket.timestamps.push(now);
  rateBuckets.set(ip, bucket);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

const VALID_PROPERTY_TYPES: PropertyType[] = ['house', 'condo', 'apartment', 'small-office'];
const VALID_CLEANING_TYPES: CleaningType[] = [
  'standard',
  'deep',
  'spring',
  'move-in',
  'move-out',
  'airbnb',
  'short-term-rental',
  'post-construction',
  'small-office',
  'commercial',
];
const VALID_FREQUENCIES: CleaningFrequency[] = ['one-time', 'weekly', 'biweekly', 'monthly'];

const SITEMAP_PATHS = [
  '/',
  '/services',
  '/services/house-cleaning',
  '/services/condo-cleaning',
  '/services/apartment-cleaning',
  '/services/deep-cleaning',
  '/services/spring-cleaning',
  '/services/move-in-cleaning',
  '/services/move-out-cleaning',
  '/services/airbnb-cleaning',
  '/services/short-term-rental-cleaning',
  '/services/post-construction-cleaning',
  '/services/small-office-cleaning',
  '/services/commercial-cleaning',
  '/locations',
  '/locations/toronto',
  '/locations/downtown-toronto',
  '/locations/north-york',
  '/locations/scarborough',
  '/locations/etobicoke',
  '/locations/east-york',
  '/locations/midtown-toronto',
  '/locations/york',
  '/locations/mississauga',
  '/locations/brampton',
  '/locations/vaughan',
  '/locations/markham',
  '/locations/richmond-hill',
  '/pricing',
  '/book',
  '/about',
  '/why-choose-us',
  '/how-it-works',
  '/reviews',
  '/faq',
  '/contact',
  '/checklists',
  '/checklists/house-cleaning-checklist',
  '/checklists/condo-cleaning-checklist',
  '/checklists/apartment-cleaning-checklist',
  '/checklists/deep-cleaning-checklist',
  '/checklists/spring-cleaning-checklist',
  '/checklists/move-in-cleaning-checklist',
  '/checklists/move-out-cleaning-checklist',
  '/checklists/airbnb-cleaning-checklist',
  '/checklists/office-cleaning-checklist',
  '/guides',
  '/guides/cleaning-frequency-guide',
  '/guides/cleaning-supplies-guide',
  '/guides/cleaning-prices-guide',
  '/blog',
  '/blog/how-much-does-house-cleaning-cost-in-toronto',
  '/blog/deep-cleaning-vs-regular-cleaning',
  '/blog/how-often-should-you-have-your-home-professionally-cleaned',
  '/blog/the-ultimate-house-cleaning-checklist',
  '/blog/move-in-cleaning-everything-you-need-to-know',
  '/blog/move-out-cleaning-checklist-for-toronto-tenants',
  '/blog/how-to-prepare-your-home-for-professional-cleaning',
  '/blog/how-much-does-condo-cleaning-cost-in-toronto',
  '/blog/airbnb-cleaning-how-to-prepare-your-property-between-guests',
  '/blog/10-areas-of-your-home-that-are-often-overlooked-during-cleaning',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cancellation-policy',
  '/satisfaction-guarantee',
];

function getBaseUrl(req: Request): string {
  const configured = process.env.APP_URL;
  if (configured && /^https?:\/\/[a-zA-Z0-9.-]+(:\d+)?(\/[^\s<>"]*)?$/.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  const rawProto = ((req.headers['x-forwarded-proto'] as string) || req.protocol || 'http')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const proto = rawProto === 'https' ? 'https' : 'http';
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`)
    .split(',')[0]
    .trim();
  const safeHost = /^[a-zA-Z0-9.-]+(:\d+)?$/.test(rawHost) ? rawHost : `localhost:${PORT}`;
  return `${proto}://${safeHost}`;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      smtpConfigured: Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS),
    });
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const urls = SITEMAP_PATHS.map((routePath) => {
      const priority = routePath === '/' ? '1.0' : routePath.startsWith('/services/') || routePath.startsWith('/locations/') ? '0.8' : '0.7';
      return `  <url>\n    <loc>${baseUrl}${routePath}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
    }).join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  app.post('/api/booking-request', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Too many requests from this network. Please wait a few minutes or contact us by phone.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;

    // Honeypot anti-spam trap: silently accept without creating a notification
    const honeypot = sanitizeText(body.website, 100);
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: 'THSC-FILTERED',
        confirmationMessage:
          'Thank you for your cleaning request! We have received your details and will contact you to verify your requirements, confirm availability, and provide your final quote. Your appointment is not confirmed until we have agreed on the final details.',
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const area = sanitizeText(body.area, 80);
    const propertyType = sanitizeText(body.propertyType, 30) as PropertyType;
    const cleaningType = sanitizeText(body.cleaningType, 40) as CleaningType;
    const frequency = sanitizeText(body.frequency, 20) as CleaningFrequency;
    const sqFtTierId = sanitizeText(body.sqFtTierId, 40) || '700-1100';
    const preferredDate = sanitizeText(body.preferredDate, 30);
    const preferredTimeWindow = sanitizeText(body.preferredTimeWindow, 60);
    const additionalInstructions = sanitizeText(body.additionalInstructions, 1200);
    const privacyAccepted = body.privacyAccepted === true;
    const businessPhone = sanitizeText(body.businessPhone, 40) || '(416) 555-0194';
    const businessEmail =
      sanitizeText(body.businessEmail, 160) ||
      process.env.BUSINESS_NOTIFICATION_EMAIL ||
      'hello@torontohighservicecleaners.ca';

    const bedrooms = Number.isFinite(Number(body.bedrooms)) ? Number(body.bedrooms) : 2;
    const bathrooms = Number.isFinite(Number(body.bathrooms)) ? Number(body.bathrooms) : 1;
    const customSqFtRaw = body.customSqFt ? Number(body.customSqFt) : undefined;
    const customSqFt =
      customSqFtRaw && Number.isFinite(customSqFtRaw) && customSqFtRaw >= 200 && customSqFtRaw <= 15000
        ? Math.round(customSqFtRaw)
        : undefined;

    const selectedExtras = Array.isArray(body.selectedExtras)
      ? body.selectedExtras.filter((x): x is string => typeof x === 'string').slice(0, 12)
      : [];

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (!isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid 10-digit phone number.';
    if (!VALID_PROPERTY_TYPES.includes(propertyType)) fieldErrors.propertyType = 'Please choose a valid property type.';
    if (!VALID_CLEANING_TYPES.includes(cleaningType)) fieldErrors.cleaningType = 'Please choose a valid service type.';
    if (!VALID_FREQUENCIES.includes(frequency)) fieldErrors.frequency = 'Please choose a valid cleaning frequency.';
    if (!preferredDate) fieldErrors.preferredDate = 'Please select a preferred date.';
    if (!preferredTimeWindow) fieldErrors.preferredTimeWindow = 'Please choose a preferred time window.';
    if (!privacyAccepted) {
      fieldErrors.privacyAccepted = 'Please acknowledge our privacy notice to submit your request.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const estimate = calculateEstimate(
      {
        propertyType,
        bedrooms,
        bathrooms,
        sqFtTierId,
        customSqFt,
        cleaningType,
        frequency,
        selectedExtras,
      },
      DEFAULT_PRICING_CONFIG
    );

    const submittedAt = new Date().toISOString();
    const referenceId = `THSC-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const estimateRange = `${formatCAD(estimate.low)} – ${formatCAD(estimate.high)} CAD`;
    const extrasText =
      estimate.selectedExtraLabels.length > 0 ? estimate.selectedExtraLabels.join(', ') : 'None selected';

    const internalEmail = {
      to: process.env.BUSINESS_NOTIFICATION_EMAIL || businessEmail,
      subject: `[New Cleaning Request ${referenceId}] ${estimate.serviceLabel} - ${fullName}`,
      sentAt: submittedAt,
      bodyLines: [
        `Reference ID: ${referenceId}`,
        `Submitted At (UTC): ${submittedAt}`,
        '',
        'CUSTOMER DETAILS',
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        area ? `GTA Area / Neighbourhood: ${area}` : 'GTA Area / Neighbourhood: Not specified (collect on follow-up)',
        '',
        'REQUESTED SERVICE & PROPERTY',
        `Service Type: ${estimate.serviceLabel}`,
        `Property Type: ${estimate.propertyLabel}`,
        propertyType === 'small-office' ? 'Bedrooms: Not applicable (Commercial/Office)' : `Bedrooms: ${bedrooms}`,
        `Bathrooms: ${bathrooms}`,
        `Approximate Size: ${estimate.sqFtLabel}`,
        `Frequency: ${estimate.frequencyLabel}`,
        `Additional Requirements / Extras: ${extrasText}`,
        '',
        'PREFERRED SCHEDULE (SUBJECT TO CONFIRMATION)',
        `Preferred Date: ${preferredDate}`,
        `Preferred Time Window: ${preferredTimeWindow}`,
        '',
        'INDICATIVE ESTIMATE SHOWN TO CUSTOMER',
        `Estimated Range: ${estimateRange}`,
        '',
        'ADDITIONAL INSTRUCTIONS',
        additionalInstructions || 'None provided.',
        '',
        'NEXT STEP: Contact customer to verify details, collect full street address, check provider availability, and share final confirmed quote & payment terms.',
      ],
    };

    const customerEmail = {
      to: email,
      subject: `We received your cleaning request (${referenceId}) - Toronto High Service Cleaners`,
      sentAt: submittedAt,
      bodyLines: [
        `Hi ${fullName},`,
        '',
        'Thank you for your cleaning request with Toronto High Service Cleaners!',
        'We have received your details and will contact you to verify your requirements, confirm availability, and provide your final quote.',
        '',
        'IMPORTANT: This submission is a booking request, not a confirmed appointment. No payment is required now, and your appointment is only confirmed once we have agreed on final pricing, payment terms, and scheduling.',
        '',
        'SUMMARY OF YOUR REQUEST',
        `Reference ID: ${referenceId}`,
        `Service: ${estimate.serviceLabel}`,
        `Property: ${estimate.propertyLabel}${propertyType === 'small-office' ? '' : ` · ${bedrooms} bed`}, ${bathrooms} bath (${estimate.sqFtLabel})`,
        `Frequency: ${estimate.frequencyLabel}`,
        `Optional Extras: ${extrasText}`,
        `Preferred Date & Window: ${preferredDate} (${preferredTimeWindow})`,
        `Indicative Estimate: ${estimateRange}`,
        additionalInstructions ? `Your Notes: ${additionalInstructions}` : '',
        '',
        'Need to adjust your request? Reach our Toronto coordination team:',
        `Phone: ${businessPhone}`,
        `Email: ${businessEmail}`,
        '',
        'Warm regards,',
        'Toronto High Service Cleaners',
      ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === '')),
    };

    const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

    res.status(200).json({
      ok: true,
      referenceId,
      submittedAt,
      deliveryMode: smtpConfigured ? 'smtp-ready' : 'preview',
      estimate: {
        low: estimate.low,
        high: estimate.high,
        rangeText: estimateRange,
        disclaimer: estimate.disclaimer,
      },
      confirmationMessage:
        'Thank you for your cleaning request! We have received your details and will contact you to verify your requirements, confirm availability, and provide your final quote. Your appointment is not confirmed until we have agreed on the final details.',
      emails: {
        internal: internalEmail,
        customer: customerEmail,
      },
    });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      res.status(429).json({
        error: 'Too many messages sent recently. Please try again in a few minutes or call us directly.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const honeypot = sanitizeText(body.companyWebsite, 100);
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        confirmationMessage: 'Thank you for reaching out. Our team will get back to you shortly.',
      });
      return;
    }

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const topic = sanitizeText(body.topic, 80) || 'General Enquiry';
    const message = sanitizeText(body.message, 2000);
    const privacyAccepted = body.privacyAccepted === true;

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Please enter your name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (phone && !isValidPhone(phone)) fieldErrors.phone = 'Please enter a valid phone number or leave blank.';
    if (message.length < 10) fieldErrors.message = 'Please share a brief message (at least 10 characters).';
    if (!privacyAccepted) fieldErrors.privacyAccepted = 'Please acknowledge our privacy notice before sending.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please check the highlighted fields.',
        fieldErrors,
      });
      return;
    }

    const sentAt = new Date().toISOString();
    const referenceId = `MSG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const businessEmail = process.env.BUSINESS_NOTIFICATION_EMAIL || 'hello@torontohighservicecleaners.ca';

    res.status(200).json({
      ok: true,
      referenceId,
      sentAt,
      confirmationMessage:
        'Thank you for contacting Toronto High Service Cleaners! We have received your message and will respond during business hours.',
      emailPreview: {
        to: businessEmail,
        subject: `[Website Enquiry ${referenceId}] ${topic} - ${name}`,
        sentAt,
        bodyLines: [
          `Reference: ${referenceId}`,
          `From: ${name} <${email}>`,
          phone ? `Phone: ${phone}` : 'Phone: Not provided',
          `Topic: ${topic}`,
          '',
          'Message:',
          message,
        ],
      },
    });
  });

const ADMIN_ALLOWED_HOSTS = new Set(
  (process.env.ADMIN_ALLOWED_HOSTS || 'admin.torontohighservicecleaners.ca,manager.torontohighservicecleaners.ca')
    .split(',')
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean)
);

function isAdminDomainRequest(req: Request): boolean {
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const hostnameOnly = rawHost.replace(/:\d+$/, '');
  return ADMIN_ALLOWED_HOSTS.has(hostnameOnly);
}

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    // Enforce strict domain separation before Vite serves HTML
    app.use(async (req: Request, res: Response, next) => {
      const isAdminHost = isAdminDomainRequest(req);
      const isAdminPath =
        req.path === '/admin' ||
        req.path === '/admin.html' ||
        req.path.startsWith('/admin/') ||
        req.path.startsWith('/src/admin/');
      if (!isAdminHost && isAdminPath) {
        res.status(404).send('Not Found');
        return;
      }
      if (isAdminHost && req.method === 'GET' && !req.path.startsWith('/api/') && !req.path.includes('.')) {
        try {
          const adminHtmlPath = path.resolve(__dirname, 'admin.html');
          const rawHtml = fs.readFileSync(adminHtmlPath, 'utf-8');
          const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
          res
            .status(200)
            .set({ 'Content-Type': 'text/html', 'X-Robots-Tag': 'noindex, nofollow' })
            .end(transformed);
          return;
        } catch (err) {
          next(err);
          return;
        }
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');

    // Block direct admin paths on the public domain
    app.use((req: Request, res: Response, next) => {
      const isAdminPath =
        req.path === '/admin' || req.path === '/admin.html' || req.path.startsWith('/admin/');
      if (!isAdminDomainRequest(req) && isAdminPath) {
        res.status(404).send('Not Found');
        return;
      }
      next();
    });

    app.use(express.static(distDir, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      const adminHost = isAdminDomainRequest(req);
      const targetFile = adminHost ? 'admin.html' : 'index.html';
      const targetPath = path.join(distDir, targetFile);
      if (fs.existsSync(targetPath)) {
        if (adminHost) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.sendFile(targetPath);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Toronto High Service Cleaners server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
