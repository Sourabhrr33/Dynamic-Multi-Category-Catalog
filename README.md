# Dynamic Multi-Category Catalog

A responsive web application that dynamically renders a multi-category product catalog from a JSON data source.

## 🚀 Live Demo

[Add your Vercel link here]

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

* Next.js (App Router)
* TypeScript
* Tailwind CSS

---

## 🛠️ How to Run

```bash
npm install
npm run dev
```

---

## ✨ Additional Improvements

* Loading states for better UX
* Error handling (item not found, empty data)
* Clean and accessible UI
* SEO-friendly metadata


