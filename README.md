
# Mini E‑Commerce (React + Vite + Redux Toolkit)

A small single‑page app that consumes the **Fake Store API** and implements:
- Product listing with search and category filter
- Product detail with quantity + add to cart
- Cart with quantity updates, removal, subtotal + grand total
- Checkout flow with form validation and order confirmation
- Global state via **Redux Toolkit**
- Caching via **localStorage** (products and cart) to avoid redundant fetches
- Loading and error states
- Clean component/page/store structure

## Stack
- React 18 + Vite
- React Router v6
- Redux Toolkit + React Redux
- Fake Store API (https://fakestoreapi.com)

## Getting started
```bash
npm install
npm run dev
```

Build and preview:
```bash
npm run build
npm run preview
```

## Project Structure
```text
src/
  components/
    Header.jsx
  hooks/
    useCachedFetch.js
  pages/
    ProductList.jsx
    ProductDetail.jsx
    Cart.jsx
    Checkout.jsx
  store/
    index.js
    productsSlice.js
    cartSlice.js
  App.jsx
  main.jsx
```

## Design decisions & trade‑offs
- **Redux Toolkit** centralizes global state (products, cart). It’s simple and scalable.
- **localStorage** caches product list/details and cart so revisits don’t re‑fetch or lose state.
- Simple CSS-in-HTML keeps the submission self‑contained; in production, use Tailwind or CSS Modules.
- Error + loading states for all pages ensure graceful UX when the API is slow or fails.
- Accessibility: alt text for images, labels for inputs, focusable links & buttons.

## Bonus ideas (not implemented, easy to extend)
- Unit tests (Vitest + React Testing Library)
- Pagination, sorting, and price range filters
- Skeleton loaders and better toasts
- Persist checkout details for returning users
- Add service worker for offline first
```
