# Salman Faris — Full Stack MERN Portfolio & CMS

A modern, dynamic Full-Stack MERN Developer Portfolio with an integrated Admin CMS Dashboard, featuring a Red & White editorial aesthetic, Framer Motion animations, CSS 3D interactions, and MongoDB-backed content management.

## Tech Stack
- **Frontend**: React.js, Vite, React Router DOM, Tailwind CSS, Framer Motion, Axios, Lucide React
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Multer, Helmet, CORS

## Project Structure
```text
portfolio/
  backend/
    config/         # DB & environment config
    controllers/    # Route controllers
    middleware/     # Auth, Multer upload, error handling
    models/         # 9 Mongoose models (Admin, Profile, Project, Skill, Experience, Education, Service, ContactMessage, SiteSettings)
    routes/         # Express REST API routers
    uploads/        # Uploaded images, resumes, and project covers
    utils/          # CRUD factory, error class, initial seed data
    app.js
    server.js
    .env.example
  frontend/
    src/
      admin/        # Protected Admin CMS pages & login/setup
      animations/   # Framer Motion variants
      components/   # Preloader, CustomCursor, MagneticButton, TiltCard, Navbar, Footer, ProjectModal
      context/      # AuthContext, PortfolioContext, ToastContext
      hooks/        # Mouse position & scroll progress hooks
      layouts/      # PublicLayout, AdminLayout
      pages/        # HomePage, NotFoundPage
      sections/     # Hero, About, Skills, Experience, Projects, Services, Education, Contact
      services/     # Axios API client
      utils/        # Media URL resolver
```

## Quick Start

### 1. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your MONGODB_URI and a strong JWT_SECRET
npm install
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 3. Initial Admin Setup
1. Ensure MongoDB is running (`mongod`).
2. Start the backend (`http://localhost:5000`) and frontend (`http://localhost:5173`).
3. Visit `http://localhost:5173/admin/login`. When no admin exists in MongoDB, the secure **Initial Admin Setup** form appears automatically so you can create your super-admin credentials.
4. Once created, you can manage your profile, resume PDF, profile photo, projects, skills, skill proficiencies, experiences, education, services, contact inbox, and SEO settings directly from the dashboard.
