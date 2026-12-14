# Deploying Desayoell on Render

This guide deploys the Django API and the React frontend on Render.

## Architecture on Render

- **desayoell-api** - Render Web Service (Python) running Django + Gunicorn
- **desayoell-db** - Render Postgres database (recommended for production)
- **desayoell-web** - Render Static Site serving the Vite React build

The frontend calls the backend via VITE_API_URL.

---

## Option A: Manual setup (recommended for clarity)

### 1. Push the project to GitHub

1. Create a GitHub repository and push this project.
2. Make sure the repo contains the ackend/ and rontend/ folders.

### 2. Create a Postgres database

1. In Render dashboard, click **New +** -> **PostgreSQL**.
2. Name: desayoell-db (or any name).
3. Choose the Free plan (or a paid plan for production).
4. After creation, copy the **Internal Database URL** (for a Render web service in the same region) or the External one if needed.

### 3. Deploy the Django backend (Web Service)

1. **New +** -> **Web Service** -> connect your repo.
2. Configure:
   - **Name:** desayoell-api
   - **Root Directory:** ackend
   - **Runtime:** Python 3
   - **Build Command:** ./build.sh
   - **Start Command:** gunicorn config.wsgi:application
3. Add Environment Variables:
   - SECRET_KEY = (generate a strong random value)
   - DEBUG = False
   - PYTHON_VERSION = 3.12.0
   - ALLOWED_HOSTS = .onrender.com (or your custom domain)
   - DATABASE_URL = (your Render Postgres connection string)
   - CORS_ALLOWED_ORIGINS = https://<your-frontend>.onrender.com
   - CSRF_TRUSTED_ORIGINS = https://<your-frontend>.onrender.com
   - BUSINESS_NAME = Desayoell
   - BUSINESS_EMAIL = malobajoel011@gmail.com
   - BUSINESS_PHONE = +254 742705858
   - BUSINESS_WHATSAPP = 254742705858
4. Deploy.

ackend/build.sh will install dependencies, collect static files, run migrations, and seed default content/admin.

> If you get a permission error for uild.sh, set the build command to:
> ash build.sh

Verify:
- https://<your-api>.onrender.com/api/meta/ returns JSON
- https://<your-api>.onrender.com/admin/ loads the admin

### 4. Deploy the React frontend (Static Site)

1. **New +** -> **Static Site** -> connect the same repo.
2. Configure:
   - **Name:** desayoell-web
   - **Root Directory:** rontend
   - **Build Command:** 
pm install && npm run build
   - **Publish Directory:** dist
3. Add Environment Variable:
   - VITE_API_URL = https://<your-api>.onrender.com/api
4. Add a Rewrite rule (important for React Router):
   - **Source:** /*
   - **Destination:** /index.html
   - **Action:** Rewrite
5. Deploy.

### 5. Final CORS/host check

Once the frontend URL is known, confirm the backend env vars match it exactly:

- CORS_ALLOWED_ORIGINS=https://desayoell-web.onrender.com
- CSRF_TRUSTED_ORIGINS=https://desayoell-web.onrender.com
- ALLOWED_HOSTS=.onrender.com (or include your exact host)

Redeploy the backend after env changes.

---

## Option B: Render Blueprint (
ender.yaml)

This repo includes a 
ender.yaml at the root. In Render:

1. **New +** -> **Blueprint**
2. Connect the repo and select the blueprint.
3. Review the services/resources and apply.
4. After the first deploy, confirm the frontend VITE_API_URL and backend CORS/CSRF values match the actual generated URLs (Render may assign slightly different names if taken).

---

## Post-deploy checklist

- [ ] Visit the frontend URL and confirm pages load
- [ ] Confirm services/projects/blog load from the API
- [ ] Submit the contact form and confirm it appears in Django admin
- [ ] Test the AI chatbot widget
- [ ] Log into /admin/ with dmin / admin and **change the password immediately**
- [ ] Set a real SECRET_KEY and keep DEBUG=False

## Changing the default admin

The app auto-creates dmin / admin if no dmin user exists (on migrate/startup). For production:

1. Log in to /admin/
2. Change the password (or create a new superuser and delete dmin)

You can also create a superuser manually:

`ash
python manage.py createsuperuser
`

(Use Render Shell from the backend service.)

## Custom domains

- Add your domain in Render for both services.
- Update backend env vars:
  - ALLOWED_HOSTS=yourdomain.com,api.yourdomain.com
  - CORS_ALLOWED_ORIGINS=https://yourdomain.com
  - CSRF_TRUSTED_ORIGINS=https://yourdomain.com
- Update frontend VITE_API_URL to your API domain and rebuild.

## Notes

- Free Render web services may spin down when idle (cold starts). This is normal on the free plan.
- SQLite is not suitable for persistent production on Render disks/ephemeral instances; use Render Postgres (DATABASE_URL).
