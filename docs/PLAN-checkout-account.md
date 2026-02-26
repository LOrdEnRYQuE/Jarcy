# PLAN: Jarcy E-Commerce Luxury Checkout & Account (Phase 5)

## 1. Overview

With the product collection and interactive shade selector completed, we are now entering the final functional phase of the Jarcy Lip Oil MVP. This phase focuses on creating a seamless, high-end checkout experience and a foundational account structure, aligning with the "Effortless Luxury" aesthetic.

- **Client:** Jarcy
- **Core Focus:** Frictionless Checkout, Premium Account Hub
- **Project Type:** WEB (E-commerce Expansion)

---

## 2. Success Criteria

- [x] **Checkout Goal:** Implement a full-page checkout flow that feels like a continuation of the brand story (no abrupt redirects to generic forms).
- [x] **Stripe Goal:** Upgrade the mock alert to a fully functional Stripe Checkout Session (Test Mode) using Next.js Server Actions.
- [x] **Account Goal:** Create an "Inner Circle" dashboard for user order history and preferences.
- [x] **Aesthetic Goal:** Maintain the UI Pro Max "Minimalist Editorial" design system.

---

## 3. Task Breakdown

### Phase 5: Seamless Checkout & Payments

- [x] **Task 1: Stripe Integration Setup**
  - **Action:** Install the official Stripe Node.js SDK and configure essential environment variables (`STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`).
  - **Agent:** `backend-specialist`
- [x] **Task 2: API Route (Server Action)**
  - **Action:** Create a Next.js Server Action (`POST /api/checkout`) to generate a Stripe Checkout Session based on the Zustand cart payload.
  - **Agent:** `backend-specialist`
- [x] **Task 3: Connected Cart Checkout**
  - **Action:** Wire the existing slide-over Cart "Checkout" button to the new server action, ensuring a smooth transition state (loading spinner).
  - **Agent:** `frontend-specialist`

### Phase 6: The "Inner Circle" Account Hub

- [x] **Task 4: Account Layout & Routing**
  - **Action:** Scaffold `/account` and `/account/orders` routes.
  - **Agent:** `project-planner`
- [x] **Task 5: Editorial Dashboard UI**
  - **Action:** Design a minimalist account dashboard using the Espresso/Cream palette, displaying mock order history and saved shade preferences.
  - **Agent:** `frontend-specialist`

### Phase X: Final Verification

- [x] **Task 6: E2E Checkout Test**
  - **Action:** Run a browser subagent test adding multiple shades and successfully redirecting to the Stripe test checkout page.
  - **Agent:** `project-planner`

---

## 4. Phase X Checklist

- [x] Stripe API keys configured in `.env.local` (Test Mode).
- [x] Cart handles multiple quantities correctly during checkout API call.
- [x] Account dashboard matches the luxury typography scale.
- [x] `npm run build` success.
