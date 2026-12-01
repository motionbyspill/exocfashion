# Exoc Fashion — exocfashion.com redesign

A modern, scroll-animated redesign of exocfashion.com. Plain HTML/CSS/JS with no build step.
Live preview: https://motionbyspill.github.io/exocfashion/

## Run locally
    python3 -m http.server 8000 --directory exocfashion-site
Then open http://localhost:8000.

## What's on the page
1. **Cinematic intro**: a dark screen opens into the sky, clouds rush past the camera, and the Exoc script swings in through 3D as clear glass (rims, highlights and refraction, like the "Air" reference). It turns into the glossy maroon and gold wordmark as you scroll. Skippable, and skipped for anyone with reduced motion turned on.
2. **Hero**: the 3D wordmark tilts with the mouse, the clouds move in two parallax layers, and a soft spotlight follows the cursor. On scroll the wordmark lifts away and the fascinator arch rises.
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
