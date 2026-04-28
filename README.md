# Crypto AI Dashboard

A full-stack **Angular 11** web application that provides real-time AI-powered sentiment analysis for major cryptocurrencies (BTC, ETH, ADA). Users access a protected dashboard after JWT authentication to view live sentiment scores, interactive price charts and a real-time news feed — all powered by a connected AI/ML backend.

## Features

- **AI Sentiment Analysis** — Real-time aggregate sentiment scoring for Bitcoin, Ethereum and Cardano, derived from live data feeds and machine learning models
- **Interactive Charts** — Five ApexCharts components covering BTC price, BTC sentiment, ETH price, ETH sentiment and ADA sentiment with dynamic series data
- **JWT Authentication** — Secure login flow with token-based auth, route guards and HTTP interceptors
- **Protected Dashboard** — `/app` route is fully guarded — unauthenticated users are redirected to `/login`
- **Real-time News Feed** — Live crypto news pulled from the backend API
- **Responsive Design** — Bootstrap 4 grid with mobile-collapsible navbar across all screen sizes
- **Token Integration** — DOGAI / AINT token on PancakeSwap with live pricing display

## Application Structure

### Routes

| Route | Component | Access |
|-------|-----------|--------|
| `/` | `HomeComponent` | Public — landing page |
| `/login` | `LoginComponent` | Public — JWT login form |
| `/app` | `AIAppComponent` | **Protected** — requires valid token |

### Components

```
src/app/
├── components/
│   ├── home/                    ← public landing page
│   ├── login/                   ← authentication form
│   └── ai-app/                  ← protected dashboard
│       ├── btc-chart/           ← BTC sentiment chart
│       ├── btc-price-chart/     ← BTC price chart
│       ├── eth-chart/           ← ETH sentiment chart
│       ├── eth-price-chart/     ← ETH price chart
│       └── ada-chart/           ← ADA sentiment chart
├── services/
│   ├── auth.service.ts          ← login, logout, token check
│   └── app.service.ts           ← news feed + sentiment API calls
├── guards/
│   └── auth.guard.ts            ← protects /app route
└── interceptor/
    └── auth.interceptor.ts      ← attaches Bearer token to all HTTP requests
```

### Auth Flow

```
User visits /app
      ↓
AuthGuard checks localStorage for Token
      ↓
Token present → allow access to AIAppComponent
Token missing → redirect to /login
      ↓
User logs in → POST /admin/users/login → token stored in localStorage
      ↓
AuthInterceptor auto-attaches Authorization: Bearer <token> to every API request
      ↓
User logs out → token removed → redirect to /
```

## Tech Stack

| Technology | Version | Usage |
|------------|---------|-------|
| **Angular** | 11.2 | Frontend framework |
| **TypeScript** | 4.1 | Strongly-typed application code |
| **Bootstrap** | 4.6 | Responsive layout and components |
| **ng-apexcharts** | 1.5 | Interactive cryptocurrency charts |
| **ngx-spinner** | 11.0 | Loading state indicators |
| **ngx-toastr** | 14.0 | Toast notifications |
| **ngx-pagination** | 5.1 | Paginated news feed |
| **RxJS** | 6.6 | Reactive HTTP and state management |
| **Karma / Jasmine** | — | Unit testing |
| **Protractor** | — | End-to-end testing |

## Getting Started

### Prerequisites

- Node.js 12+
- Angular CLI 11

```bash
npm install -g @angular/cli@11
```

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
ng serve
```

Navigate to `http://localhost:4200`

### Backend Configuration

Update `src/environments/environment.ts` with your backend URLs:

```typescript
export const environment = {
  production: false,
  baseUrlAdmin: 'http://your-backend-url/admin',
  baseUrlApi:   'http://your-backend-url/api',
};
```

### Build for Production

```bash
ng build --prod
```

Output is generated in the `dist/` folder.

### Run Tests

```bash
# Unit tests
ng test

# End-to-end tests
ng e2e
```

## Project Structure

```
crypto-ai-dashboard/
├── src/
│   ├── app/                    ← application code
│   ├── assets/images/          ← static images
│   ├── environments/           ← dev and prod config
│   ├── index.html
│   ├── styles.css
│   └── main.ts
├── e2e/                        ← end-to-end tests
├── angular.json                ← Angular CLI config
├── package.json                ← dependencies
├── tsconfig.json               ← TypeScript config
└── karma.conf.js               ← test runner config
```

## Author

**Hashir Tariq** — Software Engineering / Cybersecurity
