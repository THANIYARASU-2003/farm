# 🥭 MangoKing — Setup Guide

## 1. Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 2. Enable Email (Orders sent to singleking666@gmail.com)

Edit `.env.local`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password
```

### Getting a Gmail App Password:
1. Go to https://myaccount.google.com/security
2. Enable **2-Step Verification**
3. Go to **App Passwords** → Create one for "Mail"
4. Copy the 16-character password into `SMTP_PASS`

> ⚠️ Use a Gmail account you control (can be a new one). Never use your main password.

## 3. Change Prices or Varieties

Edit `components/Varieties.tsx` — the `MANGOES` array at the top.
Also update the prices in:
- `components/OrderForm.tsx` → `VARIETIES` array (display)  
- `app/api/order/route.ts` → `prices` object (email calculation)

## 4. Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel
```

Add your `.env.local` variables in Vercel dashboard → Settings → Environment Variables.

## 5. Project Structure

```
app/
  page.tsx          ← Main page
  layout.tsx        ← HTML wrapper + metadata
  globals.css       ← All styles
  api/order/
    route.ts        ← Sends order email

components/
  Navbar.tsx
  Hero.tsx
  Varieties.tsx
  About.tsx
  OrderForm.tsx
  Footer.tsx
```
