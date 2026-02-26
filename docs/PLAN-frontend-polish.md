# PLAN: Frontend Polish & Optimization

## 1. Project Overview

The Jarcy Lip Oil application currently features a high-end "Liquid Glass" design system on the homepage. While the aesthetic is premium, the overall user experience lacks the micro-interactions, mobile optimizations, and structural page depth required for a fully formed e-commerce brand.

## 2. Requirements Analysis

**Current State:**

- Unified homepage with Hero, Story, Shade Selector, Editorial Grid, and Quote sections.
- Basic Cart component (hidden until manual click).
- No mobile navigation menu.
- Missing tertiary pages (PDPs, Legal, FAQs).
- Image files are massive (2MB+) and unoptimized for mobile layouts.

**Missing Elements:**

1. Dedicated Mobile Navigation (Hamburger Menu).
2. Cart Auto-Open or Toast Notification upon adding items.
3. Individual Product Details Pages (PDPs) for rich storytelling per shade.
4. Essential Footer Pages (Shipping, Returns, Privacy, Terms).
5. Image `sizes` optimization for fast loading.
6. A custom Checkout Success/Cancel flow instead of relying solely on standard Stripe redirects without return handling.

## 3. Architecture & Technical Design

### New Components Needed

- `components/ui/MobileNav.tsx`: An animated full-screen overlay menu.
- `components/ui/ToastProvider.tsx`: Custom minimalist toast alerts for cart interactions.
- `app/products/[slug]/page.tsx`: Dynamic route for deep-dive product storytelling.

### Refactoring Focus

- **Image Optimization:** Update all `next/image` elements nested in `fill` containers to include the `sizes` attribute (e.g., `sizes="(max-width: 768px) 100vw, 50vw"`).
- **Zustand Store:** Add an `isCartOpen` global state flag so the cart automatically springs open when "Quick Buy" is pressed.

## 4. Phase Breakdown & Execution

### Phase 1: Micro-Interactions & Cart UX

- [x] Add `isCartOpen` state to `useCart` store.
- [x] Update `Quick Buy` buttons across the site to open the cart automatically when an item is added.
- [x] Implement a custom generic elegant Toast sequence for generic alerts.

### Phase 2: Mobile Responsiveness

- [x] Build a sleek, animated mobile hamburger menu (`MobileNav`).
- [x] Ensure the `<nav>` gracefully hides/shows links based on viewport (`hidden md:flex`) and exposes the hamburger button on mobile.

### Phase 3: Performance & Image Loading

- [x] Audit every `next/image` component.
- [x] Add strict `sizes` props so mobile browsers download 400px wide assets instead of the raw 2500px 2.5MB files.
- [x] Set `priority={true}` manually only for top-of-the-fold hero images.

### Phase 4: Page Depth & Footer

- [x] Scaffold standard boilerplate pages: `/faq`, `/shipping`, `/returns`.
- [x] Connect the empty footer `href="#"` links to these new pages.
- [x] Implement High-Fidelity Member Dashboards (Account, Orders, Rewards).

## 5. Verification

- Verify the mobile menu functions and animates flawlessly on screens < 768px.
- Confirm cart automatically opens and displays the new item effortlessly.
- Run `Lighthouse Audit` to ensure LCP drops drastically due to the `sizes` refactor.
