# AURA — Minimalist E-Commerce Storefront

AURA is a premium, minimal e-commerce storefront showcasing modular home, tech, and office accessories. It is built using clean, vanilla HTML5, CSS3, and ES6 JavaScript, strictly following the **Lumiere Minimal** design system philosophy.

The highlight of the storefront is a fully functional **Multiple Wishlist Collections System** with a sidebar accordion interface that supports **mandatory collection merging and automatic source cleanups**.

## 🌟 Key Features

- **Lumiere Minimal Aesthetics**: Sophisticated geometry (`Outfit` headings and `Inter` body typography), cool neutral backdrops, elegant emerald green accents (`#059669`), and smooth glassmorphism layers (`backdrop-filter`).
- **Responsive Product Showcase**: Clean product gallery cards displaying mock high-end objects with categories, descriptions, price tags, and interactive heart icons.
- **Multiple Collections**: Organize saved items into separate collections (e.g., "Office Workspace", "Living Room Accents").
- **Collapsible Sidebar Accordions**: Access active collections, view products, switch collections, and merge collections in a tidy drawer layout. The panels utilize mutually exclusive expand/collapse transitions.
- **Wishlist Merging (Core Requirement)**:
  - Select any two distinct collections from the sidebar.
  - Combines their products into a single new wishlist.
  - Handles **deduplication** automatically (preserving item order).
  - **Auto-Deletion**: Deletes the original source collections upon a successful merge to prevent clutter and duplicate lists.
- **LocalStorage Persistence**: Saves all wishlist updates and merged states automatically so that changes persist across reloads.
- **Dark Mode Support**: Fluid transition between light and deep charcoal dark mode templates.

## 📂 Project Structure

- `index.html`: Entry point representing the hero banner, product grid, collections sidebar, and quick-add modals.
- `styles.css`: Implements typography, variables, responsive breakpoints, animations, and accordion styling.
- `app.js`: Core frontend state management, local database, wishlist operations, and list merging algorithm.

## 🚀 How to Run Locally

Because modern web browsers block `localStorage` operations on local file paths (`file://`), you should run a local web server to test the persistent behavior:

1. Open a terminal in the root directory and start a Python HTTP server:
   ```bash
   python -m http.server 8000 --bind 127.0.0.1
   ```
2. Open your web browser and navigate to:
   ```
   http://localhost:8000
   ```

## 🧪 Testing the Wishlist & Merge Flow

1. **Add Items**: Click the heart button on any product card in the gallery. A quick-add popover will let you choose which collection to add it to, or type a name to create a new one instantly.
2. **Open Sidebar**: Click the heart icon in the navigation bar header. The sidebar drawer will slide open.
3. **Switch active collection**: Click the **Active: [Collection Name]** accordion header inside the drawer, select a collection from the dropdown list, and view its saved items. You can also delete the active collection using the trash button next to the selector.
4. **Merge collections**:
   - Click the **Merge Collections** accordion header. The active collection list slides shut automatically.
   - Choose Source A (e.g., "Office Workspace") and Source B (e.g., "Living Room Accents") from the dropdowns.
   - Type a custom name for the new collection, and click **Merge & Save**.
   - The two source lists will be deleted, and a new unified collection containing all items (without duplicates) will appear.
