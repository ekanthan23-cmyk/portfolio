import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_ROLES = [
  'College Student',
  'Working Professional',
  'Other Professional',
] as const;

const rateBucket = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
    const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
    const role = typeof body.role === 'string' ? body.role.trim() : '';
    const subject = typeof body.subject === 'string' ? stripHeaderBreaks(body.subject) : '';
    const service = typeof body.service === 'string' ? stripHeaderBreaks(body.service) : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || name.length > 100) {
      res.status(400).json({ ok: false, error: 'Please enter your name (up to 100 characters).' });
      return;
    }
    if (!email || email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (!ALLOWED_ROLES.includes(role as (typeof ALLOWED_ROLES)[number])) {
      res.status(400).json({ ok: false, error: 'Please select your role from the dropdown.' });
      return;
    }
    if (!subject || subject.length > 160) {
      res.status(400).json({ ok: false, error: 'Please enter a subject (up to 160 characters).' });
      return;
    }
    if (!message || message.length > 3000) {
      res.status(400).json({ ok: false, error: 'Please enter your message (up to 3,000 characters).' });
      return;
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpPort = Number(process.env.SMTP_PORT || '587');
    const smtpSecure = process.env.SMTP_SECURE === 'true';
    const recipient = process.env.CONTACT_TO_EMAIL?.trim() || 'ekanthan23@gmail.com';

    if (!smtpHost || !smtpUser || !smtpPass) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Direct server email delivery is not configured yet. Please send this message directly using your Email App or WhatsApp button below.',
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const safeService = service || 'General Inquiry';
      const mailText = [
        `New portfolio message`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Role: ${role}`,
        `Service: ${safeService}`,
        `Subject: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join('\n');

      await transporter.sendMail({
        from: smtpUser,
        to: recipient,
        replyTo: email,
        subject: `[Portfolio] ${subject} (${name})`,
        text: mailText,
      });

      res.status(200).json({
        ok: true,
        delivered: true,
        message: 'Your message has been delivered to Kanthan E.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        configured: true,
        error:
          'Could not deliver email right now. Please try again or use your Email App / WhatsApp below.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || '3000');
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

startServer();
