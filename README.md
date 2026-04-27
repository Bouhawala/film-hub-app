# FilmHub App

A modern Angular frontend application for browsing films, managing favorites, and personalizing your experience.

## 🌍 Live Demo

| Service | URL |
|---------|-----|
| **Frontend** | https://film-hub-app.netlify.app |
| **Backend API** | https://film-hub-api-xnp0.onrender.com |

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│              Angular 21                 │
├─────────────┬───────────────────────────┤
│    Core     │        Features           │
│ - Auth      │ - Film Library            │
│ - Guards    │ - Film Details            │
│ - Intercept │ - Auth (Login/Register)   │
│ - Theme     │ - Settings                │
└─────────────┴───────────────────────────┘
↕
FilmHub API (Spring Boot) http://localhost:8080
```
## 🚀 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 21 | Framework |
| Angular Material | - | UI components |
| ngx-translate | 17 | Internationalization |
| country-flag-icons | - | Language switcher flags |
| RxJS | - | Reactive programming |
| TypeScript | - | Language |

## 📦 Project Structure
```
src/app/
├── core/
│   ├── auth/          ← AuthService, TokenService, FavoriteService
│   ├── guards/        ← AuthGuard, GuestGuard
│   ├── interceptors/  ← JwtInterceptor
│   └── theme/         ← ThemeService
├── shared/
│   ├── components/
│   │   ├── topbar/    ← Navigation, theme toggle, language switcher
│   │   └── footer/    ← App version, powered by
│   ├── styles/        ← Shared SCSS
│   └── validators/    ← PasswordMatchValidator
└── features/
├── films/
│   ├── film-library/  ← Home page, filters, sorting
│   └── film-details/  ← Protected film details
├── auth/
│   ├── login/         ← Sign in page
│   └── register/      ← Sign up page
└── settings/          ← User profile management
```

## 🌍 Supported Languages

| Language | Code | File |
|----------|------|------|
| English | `en` | `public/i18n/en.json` |
| French | `fr` | `public/i18n/fr.json` |
| German | `de` | `public/i18n/de.json` |

## 🎨 Features

| Feature | Description |
|---------|-------------|
| Film Library | Browse films with search, filtering and sorting |
| Film Details | Protected page with detailed film information |
| Favorites | Manage favorites, persisted across page reloads |
| Dark/Light Mode | System default theme with manual toggle |
| i18n | English, French and German support |
| JWT Auth | Secure authentication with auto token expiry handling |
| Responsive | Works across all screen sizes |

## 🏃 Running Locally

### Prerequisites
- Node.js 18+
- npm 9+

### Steps

**1. Clone the repository:**
```bash
git clone <repository-url>
cd film-hub-app
```

**2. Install dependencies:**
```bash
npm install
```

**3. Run the application:**
```bash
npm start
```

**4. The app will be available at:**
```
http://localhost:4200
```
> ⚠️ Make sure the backend is running on `http://localhost:8080`

## ⚙️ Environment Configuration

| File | Purpose |
|------|---------|
| `src/environments/environment.ts` | Development config |
| `src/environments/environment.prod.ts` | Production config |

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080'
};
```

## 🔐 Authentication Flow
```
User → Login/Register → JWT Token → LocalStorage
↓
Protected Route → AuthGuard → Token Valid? → Allow/Redirect
↓
JWT Interceptor → Attach Token → API Request
```
## 🏛️ Technical Choices

| Choice | Reason |
|--------|--------|
| **Angular Material** | Rich UI components, consistent design system |
| **Signals** | Angular 19+ reactive primitives, better performance than RxJS for UI state |
| **Standalone Components** | Modern Angular approach, no NgModules needed |
| **ngx-translate** | Runtime language switching without page reload |
| **JWT in localStorage** | Simple persistence, cleared on logout |
| **Functional Guards** | Modern Angular approach, cleaner than class-based |
| **Functional Interceptors** | Modern Angular approach, inject() compatible |