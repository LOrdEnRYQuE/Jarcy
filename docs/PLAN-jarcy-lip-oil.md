# PLAN: Jarcy Lip Oil Collection Web Shop

## 1. Overview

Building a high-end, e-commerce experience for the **Jarcy Lip Oil Collection**. The shop must embody "Effortless Luxury" through sophisticated minimalism, massive typography, and immersive transitions. It is a full-featured store from landing to checkout.

- **Client:** Jarcy
- **Core Product:** High-performance Lip Oil
- **Project Type:** WEB (Full E-commerce)

---

## 2. Success Criteria

- [x] **Aesthetic Goal:** Achieve "Effortless Luxury" (Swiss Luxury direction).
- [x] **Interactive Goal:** Full-screen immersive transitions with floating products.
- [x] **Business Goal:** Seamless "Quick Buy" and functional Stripe checkout.
- [x] **Technical Goal:** Lighthouse score > 90 (Performance & SEO).
- [x] **Rule Compliance:** No Purple/Violet, No Bento Grids, Massive Typography utilized.

---

## 3. Tech Stack

| Tier          | Technology                       | Rationale                                          |
| :------------ | :------------------------------- | :------------------------------------------------- |
| **Frontend**  | Next.js 15+ (App Router)         | Speed, SSR for SEO, Modern hydration.              |
| **Styling**   | Custom Tailwind CSS              | Precise control over "Swiss Luxury" tokens.        |
| **Animation** | Framer Motion                    | Smooth, physics-based "floating" transitions.      |
| **Payments**  | Stripe                           | Industry standard for secure, high-trust checkout. |
| **Assets**    | AI-Generated (Midjourney/DALL-E) | Bespoke macro-swirls and glass renders.            |

---

## 4. File Structure (Final)

```
/src
  /app
    /layout.tsx       # Root layout, brand fonts, global cart
    /page.tsx         # Immersive Hero & Storytelling (Verified)
  /components
    /ui
      /Cart.tsx       # Fluid cart overlay with Zustand state
  /styles
    /globals.css      # Design Tokens (Espresso, Cream, Coral)
  /lib
    /stripe.ts        # Mock stripe logic
    /store.ts         # Zustand Cart state
```

---

## 5. Task Breakdown

### Phase 1: Foundation & Brand Assets

- [x] **Task 1: Project Initialization**
  - **Action:** Scaffold Next.js project with Tailwind.
  - **Verify:** `npm run dev` starts successfully.
- [x] **Task 2: AI Asset Generation**
  - **Action:** Generate macro lip oil swirls, glass bottle renders, and skin glow swatches.
  - **Verify:** High-res assets saved in `/public/assets/brand`.

### Phase 2: Design System & Immersive UI

- [x] **Task 3: Custom Design Tokens**
  - **Action:** Configure `globals.css` with Espresso (#1A120B), Cream (#F5EFE6), and Burnt Coral (#FF6B35).
  - **Verify:** Colors applied to global layout.
- [x] **Task 4: The Immersive Hero**
  - **Action:** Implement full-screen section with massive typography and floating product image.
  - **Verify:** Scroll-triggered animations and floating effect active.

### Phase 4: Product Expansion & Storytelling

- [x] **Task 8: Multi-Shade Collection Data**
  - **Action:** Define a structured product list (Clear, Rose, Peach, Espresso) in `src/lib/data.ts`.
  - **Agent:** `project-planner`
- [x] **Task 9: AI Asset Generation (Shades)**
  - **Action:** Generate macro texture shots and bottle renders for each shade.
  - **Agent:** `project-planner` (via `generate_image`)
- [x] **Task 10: Immersive Collection UI**
  - **Action:** Create a dedicated "Select Your Shade" section with full-screen transitions between colors.
  - **Agent:** `frontend-specialist` (Skill: `frontend-design`)
- [x] **Task 11: Dynamic Quick Buy & Cart Refresh**
  - **Action:** Update cart to handle multiple line items and quantities properly.
  - **Agent:** `frontend-specialist`

### Phase X: Final Verification

- [x] **Task 7: Visual & Functional Audit**
  - **Action:** Verified via browser subagent.
  - **Verify:** 100% synchronization and aesthetic compliance.

---

## 6. Phase X Checklist

- [x] No purple/violet used.
- [x] Massive Typography utilized in Hero.
- [x] Sharp edges (0px-2px radius) used for luxury feel.
- [x] Stripe checkout mocked and triggered.
- [x] Mobile navigation layout verified.
- [x] `npm run dev` success.
