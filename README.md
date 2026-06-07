# The Mart — E-commerce Assignment

A React e-commerce app for browsing products, viewing details, and managing a shopping cart. Built with Create React App, TypeScript, React Router, and the Platzi Fake Store API.

## Setup

**Prerequisites:** Node.js 18+ and npm

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
```

### E2E tests (Playwright)

```bash
# Install Playwright browsers (first time only)
npx playwright install chromium

# Run tests (starts dev server on port 3001 automatically)
npm run test:e2e
```

> E2E tests use port 3001 to avoid conflicts if another app is running on 3000.

## Features

- **Product listing** — responsive grid with image, title, category, and price
- **Category filter** — refetches products from API when category changes
- **Price sorting** — low-to-high and high-to-low
- **Shareable filters** — category and sort state stored in URL query params
- **Product detail** — dynamic route at `/product/:id/details`
- **Cart** — add items, adjust quantity, remove items, view count and total in footer, persisted in localStorage
- **Navigation** — Home, Product Detail, Cart, and back link from detail page

## Architecture

```
src/
├── components/       # Reusable UI (ProductCard, Layout, etc.)
├── context/        # CartContext for global cart state
├── hooks/          # useProducts for fetching + sorting
├── pages/          # Route-level pages
├── services/       # API calls
├── types/          # TypeScript interfaces
└── utils/          # URL filter helpers
```

### Key decisions


| Area             | Choice                         | Reason                                                   |
| ---------------- | ------------------------------ | -------------------------------------------------------- |
| State management | React Context API              | Simple global cart state without extra libraries         |
| Data fetching    | `useEffect` + `fetch`          | Straightforward for a small app; no React Query overhead |
| Routing          | React Router v6                | Nested layout with shared header/footer                  |
| URL filters      | `useLocation` + manual parsing | Keeps filters shareable without `useSearchParams`        |
| Styling          | CSS Modules                    | Scoped styles, no UI library dependency                  |
| Cart persistence | localStorage                   | Survives page refresh (bonus requirement)                |


### Data flow

1. **Home page** reads `category` and `sort` from URL query string
2. On filter change, URL updates and `useProducts` refetches from API
3. Category filtering uses `?categoryId=` API param (server-side)
4. Price sorting is done client-side after fetch — the API has no sort parameter
5. **Cart** syncs to localStorage on every change via `CartContext`

## API

Products and categories are fetched from the [Platzi Fake Store API](https://fakeapi.platzi.com):

```
Base URL: https://api.escuelajs.co/api/v1

GET /products
GET /products?categoryId={id}
GET /products/{id}
GET /categories
```

> **Note:** `fakeapi.platzi.com` is the documentation site. The live API endpoint is `api.escuelajs.co`.

## Assumptions & trade-offs

- **Single category filter** — only one category can be selected at a time, matching the assignment spec
- **Client-side price sort** — API supports filtering but not sorting; products are sorted after fetch
- **Cart quantity controls** — increment/decrement on cart page; decrementing to zero removes the item
- **Remove from cart** — explicit remove button per line item
- **No pagination** — all products load at once; fine for the ~50 items in the fake API

## Suggested commit history

```
feat: scaffold CRA project with TypeScript and routing
feat: add API service and product/category types
feat: implement product listing with category filter
feat: add URL-based filter persistence
feat: create product detail page with add to cart
feat: add cart context with localStorage persistence
style: add responsive CSS modules for all pages
test: add Playwright e2e tests for core flows
docs: add README with setup and architecture notes
```

