# Desayoell - AI-Powered Tech Solutions Platform

Desayoell is a full-stack Django + React web app for a software/hardware consultation and buying firm. It includes a public website, project showcase, shop, blog, contact/inquiry capture, and a built-in AI assistant that answers clients based on their prompts and business scope.

## Features

- **Modern landing page** with hero, stats, services, featured projects, testimonials, and CTA
- **Services catalog** (software, hardware, consultation, AI) managed via Django admin
- **Project showcase** for web, mobile, and desktop/computer apps with platform filters and search
- **Shop / packages** for software and hardware offerings with WhatsApp order links
- **Blog system** (publish/draft, categories, detail pages) managed via Django admin
- **Contact form** that stores inquiries in the database
- **AI assistant chatbot** (floating widget) that auto-replies based on user intent and business scope (services, pricing guidance, contact, support, etc.)
- **Django Admin** for managing services, projects, products, posts, testimonials, and inquiries
- **Default admin auto-created on startup/migrate**: username dmin, password dmin
- **Render-ready deployment** (Blueprint 
ender.yaml + build script)

## Tech Stack

- **Backend:** Django, Django REST Framework, SQLite (dev) / Postgres (prod), Gunicorn, WhiteNoise
- **Frontend:** React (Vite), React Router, Axios
- **Deployment:** Render (Web Service for API + Static Site for frontend)

## Project Structure

`	ext
Desayoell/
├── backend/                 # Django API
│   ├── config/              # settings, urls, wsgi
│   ├── core/                # models, views, serializers, admin, seed command
│   ├── build.sh             # Render build script
│   ├── requirements.txt
│   └── .env.example
├── frontend/                # React app (Vite)
│   ├── src/
│   │   ├── components/      # Navbar, Footer, ChatBot
│   │   ├── pages/           # Home, Services, Showcase, Shop, Blog, Contact
│   │   └── api.js           # API client
│   └── .env.example
├── docs/
│   └── DEPLOYMENT_RENDER.md
├── render.yaml              # Render Blueprint (optional one-click infra)
└── README.md
`

## Contact Details (built into the app)

- **Phone / WhatsApp:** +254 742705858
- **Email:** malobajoel011@gmail.com
- **WhatsApp link:** https://wa.me/254742705858

These are shown across the site and used by the AI assistant replies.

## Local Setup

### Prerequisites
- Python 3.10+ (3.12 recommended for deployment)
- Node.js 18+ and npm

### 1) Backend (Django)

`ash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
copy .env.example .env   # Windows (or: cp .env.example .env)

python manage.py migrate
python manage.py seed
python manage.py runserver
`

Backend runs at: http://localhost:8000

- API root: http://localhost:8000/api/
- Admin: http://localhost:8000/admin/
- Default admin credentials (auto-created): **username:** dmin **password:** dmin

> The default admin is also auto-created on migrate via a post_migrate signal, and the seed command ensures it exists too.

### 2) Frontend (React)

Open a new terminal:

`ash
cd frontend
npm install
copy .env.example .env   # Windows (or: cp .env.example .env)
npm run dev
`

Frontend runs at: http://localhost:5173

The frontend reads the API base URL from VITE_API_URL (default http://localhost:8000/api).

## API Endpoints

- GET /api/meta/ - business/site meta (name, contact)
- GET /api/stats/ - counts for homepage stats
- GET /api/services/ - list services (?category=software|hardware|consultation|ai&featured=true)
- GET /api/projects/ - list projects (?platform=web|mobile|desktop&q=...)
- GET /api/products/ - list products (?category=software|hardware|bundle)
- GET /api/posts/ - list published blog posts (?q=...)
- GET /api/posts/<slug>/ - blog post detail
- GET /api/testimonials/ - testimonials
- POST /api/inquiries/ - submit contact/inquiry
- POST /api/chat/ - AI assistant reply ({ "message": "...", "history": [...] })

## AI Assistant

The chatbot is a floating widget on every page. It sends the user's message (and recent history) to POST /api/chat/. The backend uses a rule-based, scope-aware responder that:

- understands greetings and common intents (web/mobile/desktop apps, hardware, consultation, pricing, support, contact)
- answers within Desayoell's business scope
- includes direct contact details (phone/WhatsApp/email) when relevant
- handles fallback gracefully and suggests next steps

You can extend it to use an LLM provider by replacing generate_bot_reply in ackend/core/views.py (keep the same endpoint contract).

## Admin / Content Management

Log in at /admin/ with dmin / admin to manage:
- Services, Projects, Products
- Blog posts (set status to Published to show on site)
- Testimonials
- Inquiries (contact form submissions)
- Site settings

## Deployment (Render)

See the full step-by-step guide: [docs/DEPLOYMENT_RENDER.md](docs/DEPLOYMENT_RENDER.md)

Quick summary:
- Deploy **backend** as a Render **Web Service** (Python) using ackend/build.sh and gunicorn config.wsgi:application
- Deploy **frontend** as a Render **Static Site** (build 
pm install && npm run build, publish dist)
- Set VITE_API_URL on the frontend to your backend /api URL
- Set CORS/CSRF/ALLOWED_HOSTS env vars on the backend to match your Render URLs
- A 
ender.yaml Blueprint is included for convenience.

## Notes / Security

- Change the default admin password after first login (especially in production).
- Set a strong SECRET_KEY and DEBUG=False in production.
- Configure ALLOWED_HOSTS, CORS_ALLOWED_ORIGINS, and CSRF_TRUSTED_ORIGINS for your real domains.

## License

Private / client project (customize as needed).
