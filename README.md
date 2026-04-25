# Dynamic Multi-Category Catalog

A responsive web application that dynamically renders a multi-category product catalog from a JSON data source.

## 🚀 Live Demo

https://dynamic-multi-category-catalog.vercel.app/

---

## ✅ Assignment Requirements → Implementation

### 1. Category Overview (Home Page)

* Displays multiple categories (Cars, Bikes, Phones, Computers)
* Each category shows a preview of items
* Clear visual separation using sections and responsive grid layout

### 2. Item Detail Page

* Dedicated page for each item (`/[category]/[slug]`)
* Displays:

  * Item name
  * Category
  * Image
  * All item properties dynamically

### 3. Dynamic Rendering (Core Requirement)

* No hardcoded fields
* All item attributes are rendered dynamically:

```js
item.itemprops.map((prop) => (
  <div key={prop.label}>
    <strong>{prop.label}:</strong> {prop.value}
  </div>
))
```

👉 This ensures different categories (Cars, Phones, etc.) can have completely different properties without changing UI code.

### 4. Responsiveness

* Mobile-first layout
* Responsive grid system
* Works across mobile, tablet, and desktop

---

## 🧠 Key Design Decisions

### Dynamic Data Handling

The app reads from a single JSON source and renders UI based on available data. This allows easy scalability when new categories or properties are added.

### Component Structure

* Reusable UI components
* Separation of concerns (UI vs data layer)
* Clean routing using Next.js App Router

---

## ⚙️ Tech Stack

* Next.js 14 (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion (for modal animations & micro-interactions)
* Lucide React (for crisp consistent iconography)

---

## 🛠️ How to Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to preview the catalog.

---

## ✨ Additional Features & Premium UX

* **Global Command Menu (`Cmd+K`)**: A custom-built, fully accessible search modal powered by Framer Motion. Press `Cmd+K` (or `Ctrl+K`) anywhere in the app to instantly search the entire JSON catalog and directly navigate to item details via arrow keys or enter.
* **Glassmorphism & Micro-Interactions**: The detail page hero images (`ItemHero`) feature a dynamic, mouse-tracking radial gradient overlay that simulates studio glass-glare, providing an incredibly premium, Apple-like feel.
* **Snappy, Robust Card Navigation**: Item cards feature an absolute pseudo-link layer overlay, completely eliminating hit-area bugs and providing buttery-smooth hover elevations.
* **Loading and Empty States**: Elegant skeleton loaders and a custom `404 Not Found` page using responsive layouts.
* **SEO-friendly metadata**: Built-in dynamic OpenGraph tags generated across all pages.
* **Dark Mode**: Integrated dark/light mode seamless toggle functionality.
