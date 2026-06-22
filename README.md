# BDMartify - Premium E-Commerce Frontend SPA

BDMartify is a modern, responsive React Single Page Application (SPA) designed and built from scratch with a focus on premium UI/UX standards, semantic layouts, and seamless user interaction flows. This project is built using **Vite, React Router v6, React Context API, and Tailwind CSS**, featuring an accent blue branding scheme (`#2563EB`) tailored for modern tech storefronts.

---

## 🎨 UI/UX & Design Philosophy

The application is structured from the user's perspective to guarantee an intuitive, premium, and distraction-free shopping journey:
*   **Modern Minimalist Aesthetic**: Uses clean space, harmonized slate backgrounds, and a curated tech-blue accent palette for a trustworthy, corporate identity.
*   **Intuitive Navigation**: Seamless, zero-page-reload routing powered by React Router ensures instant navigation across the homepage, shop catalog, details pages, cart, and checkout.
*   **Micro-Interactions**: Hover scales, transition shifts, border changes on selection, and pulse badges create a tactile, responsive feel that guides user focus.
*   **Dynamic Data Displays**: Spec sheets, real BDT pricing comparison benchmarks, and quantity adjustments are rendered contextually.

---

## 🚀 Key Features

*   **Interactive Homepage**: Highlights promotions with Hero banners, categorized catalogs, best sellers, special offers, trust grids, and subscription newsletters.
*   **Rich Product Details**: Features a thumbnail image switcher gallery, detailed specifications list, quantity modifier, and related product recommendation reels.
*   **Stateful Cart Management**: Centralized Context state handles additions, quantity updates, dynamic calculations of subtotals and checkout taxes, and empty-state placeholders.
*   **Polished Checkout Flow**: Integrates address select grids, dynamic input validations, and toggled payment method forms:
    *   *Cash on Delivery*: Context-aware instructions.
    *   *Credit Card*: Custom mock credit card visualization that reflects inputs in real time.
    *   *Mobile Banking*: Selectors for local wallet gateways (bKash, Nagad, Rocket) with wallet number validation.
*   **Local State Persistence**: Syncs cart contents, shipping addresses, and order histories to `localStorage` to ensure a consistent experience across sessions.

---

## 🛠️ Tech Stack & Tooling

*   **Core Framework**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite 8](https://vite.dev/)
*   **Routing**: [React Router 7](https://reactrouter.com/) (using client-side routing)
*   **Styling**: [Tailwind CSS v3](https://tailwindcss.com/) & Autoprefixer
*   **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

---

## 📦 Project Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher recommended) and `npm` installed.

### 1. Install Dependencies
Clone the repository, navigate to the project directory, and run:
```bash
npm install
```

### 2. Start Development Server
Start the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
The application will run on `http://localhost:5173/` by default.

### 3. Build for Production
To compile and bundle files for production, run:
```bash
npm run build
```
Vite will output the optimized static build under the `dist/` directory.

### 4. Preview the Production Build
To preview the generated production build locally, run:
```bash
npm run preview
```
The preview server will run on `http://localhost:4173/` by default.

---

## 🏛️ Architectural Decisions

1.  **Direct Vanilla Utilities**: Styled purely with Tailwind CSS utilities. By avoiding heavy external UI frameworks (e.g. Radix, Bootstrap), the application keeps the DOM lightweight, prevents styling clashes, and speeds up paint times.
2.  **Centralized React Context**: Shared states (user profiles, cart mappings, order histories) are managed through a single global provider (`src/context/AppContext.jsx`), keeping state mutations predictable and performant.
3.  **Local Data Catalogs**: Mock database items, default saved shipping addresses, and profiles are grouped cleanly under `src/assets/productData.js` to simulate database interactions.
