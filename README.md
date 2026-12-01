# Exoc Fashion — exocfashion.com redesign

A modern, scroll-animated redesign of exocfashion.com. Plain HTML/CSS/JS with no build step.
Live preview: https://motionbyspill.github.io/exocfashion/

## Run locally
    python3 -m http.server 8000
Then open http://localhost:8000. Use a local server rather than opening the file directly, so page transitions work.

## Pages
- `index.html`: home. Cinematic glass intro (plays once per visit), department ticker, giant type, reviews and the Exoc promise. Socials and more reviews go here.
- `shop.html`: everything, or one department or sub-category from the URL, e.g. `shop.html?dept=beauty&sub=Hair%20%26%20Wigs`. Each gets its own title, breadcrumb and sub-category chips.
- `search.html`: search, with `?q=` support. The menu's search box sends you here.
- `chrome.js`: the shared header, sidebar menu, page transition, bag and footer, written once and mounted on every page.
- Every internal link plays the page transition. The sidebar is the main way between pages.

## What's on the pages
1. **Cinematic intro**: a dark screen opens into the sky, clouds rush past, and the glass Exoc swings upright from a huge, tilted close-up (like the "Air" reference). Skippable, and skipped for anyone with reduced motion turned on.
2. **Hero**: the glass wordmark tilts with the mouse. On scroll it spins a full turn on its vertical axis while it rises and shrinks into the header logo, then the fascinator arch and headline come in.
3. **Menu**: a full-screen menu that opens as a circle from the menu button with a gold edge. Department rows rise in one by one; hovering a row swaps the photo and sub-categories, and picking one plays a transition panel that lands on the filtered shop.
4. **Department ticker, category board** (tilts toward the mouse), **giant scroll type**, **New in** rail (drag with the mouse), **self-typing search**, **filterable shop**, **reviews**, the **promise** section and a **footer** whose giant wordmark lights up under the cursor.
5. **Mouse interaction**: a custom cursor that shows labels (View, Add, Drag, Explore), magnetic buttons, and 3D tilt with a light glare on cards.

## Performance
- Smooth inertia scrolling on desktop comes from Lenis (MIT), bundled in `vendor/`. Phones keep native scrolling.
- Mouse effects only run with a real mouse, and scroll-driven pieces sit on their own GPU layers.

## Editing
- **Products, categories, reviews**: the data arrays at the top of `main.js`.
- **Prices marked `TODO`** were not visible in the screenshots. Confirm them before launch.
- **Images**: in `images/`, cropped from phone screenshots. Swap in the original high-resolution product photos (same filenames) for best quality.
- **Colours and fonts**: CSS variables at the top of `styles.css`.

## Not connected yet
Checkout, wishlist and product pages are front-end only. To go live, port these templates into the
current store platform (e.g. WooCommerce or Shopify) so cart, payments and stock stay real.
