<div align="center">

# Saleh Ahmad

### Full Stack Web Developer · Dhaka, Bangladesh

I build full stack web apps, from the interface people click through to the API and database behind it. I work with Next.js, Node.js and PostgreSQL, and I care about code that stays easy to read and change.

[Portfolio](https://salehahmad.vercel.app/) · [Projects](https://salehahmad.vercel.app/#projects) · [Contact](https://salehahmad.vercel.app/#contact)

</div>

---

## About This Repository

**Portfolio Contact Backend** is the REST API behind the contact form of my portfolio at [salehahmad.vercel.app](https://salehahmad.vercel.app/). It validates each message and stores it in a PostgreSQL database.

**Live API:** https://portfolio-contact-backend-ten.vercel.app

## About Me

I enjoy turning ideas into practical digital products, solving problems through code, and continuously learning new technologies to build better web experiences.

**Education:** M.A. in Political Science, Kabi Nazrul Government College (2019)
**Languages:** Bengali (Native), English (Intermediate)

## Technical Skills

| Area               | Technologies                                                  |
| ------------------ | ------------------------------------------------------------- |
| Frontend           | HTML, CSS, Tailwind CSS, JavaScript, TypeScript, Next.js      |
| Backend & Database | Node.js, Express.js, PostgreSQL, Prisma ORM                   |
| Tools              | Git, GitHub                                                   |

## Projects

### Load Shedding & Power Management
Web app for following load shedding schedules and managing power information, with a separate API service.
[Live](https://load-shedding-frontend.vercel.app/) · [Frontend](https://github.com/abusaleh233/load-shedding-frontend.git) · [Backend](https://github.com/abusaleh233/load-shedding-api.git)

### Nexus-School
School web app with a separate frontend and a dedicated server for its data.
[Live](https://nexus-school2.netlify.app/) · [Frontend](https://github.com/emon35410/Nexus-School) · [Backend](https://github.com/MahialamDev/nexus-school-server)

## This API

### Stack
Node.js, Express.js, TypeScript, PostgreSQL (Neon), Prisma ORM, Zod, Helmet, CORS, express-rate-limit. Deployed on Vercel.

### Features
- Server-side validation with field-level error messages
- Rate limiting: 5 requests per 15 minutes per IP
- CORS restricted to allowed frontend origins
- Centralized error handling
- Health check endpoint

### Endpoints

`GET /api/health`

```json
{ "status": "ok", "message": "Portfolio API is running." }
```

`POST /api/contact`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project inquiry",
  "message": "Hello, I would like to work with you."
}
```

| Field   | Rules            |
| ------- | ---------------- |
| name    | 2 to 100 chars   |
| email   | valid email      |
| subject | 3 to 150 chars   |
| message | 10 to 5000 chars |

Responses: `201` saved · `400` validation error · `429` too many requests · `500` server error

### Run Locally

```bash
npm install
```

Create `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST-pooler/neondb?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST/neondb?sslmode=require"
FRONTEND_URL="http://localhost:3000"
PORT=5000
```

```bash
npx prisma db push
npm run dev
```

### Deploy (Vercel)

Set `DATABASE_URL`, `DIRECT_URL` and `FRONTEND_URL` in the Vercel project's Environment Variables, then:

```bash
vercel --prod
```

## Get In Touch

Open to full-time positions, freelance projects, and collaborations.

- Email: [abusaleh233@gmail.com](mailto:abusaleh233@gmail.com)
- Portfolio: [salehahmad.vercel.app](https://salehahmad.vercel.app/)
- Location: Dhaka, Bangladesh

---

<div align="center">© 2026 Saleh Ahmad. All rights reserved.</div>