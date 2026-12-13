# GEDORE Automotive — Interactive Concept & Visual Marketing Prototype

> **Disclaimer:** This is an independent portfolio & concept project created for application and demonstration purposes (`Bewerbung`). It is not an official product, website, or commercial offer of GEDORE Werkzeuge GmbH & Co. KG. All trademarks, brand names, and standards referenced belong to their respective owners.

## Überblick (Overview)

An interactive B2C / prosumer landing page and product showcase tailored for **automotive enthusiasts, private mechanics, and independent workshop owners**. The concept bridges GEDORE's industrial heritage and strict technical standards with modern visual marketing, lightweight 3D interaction, standards-based filtering, and a simulated checkout & demo order flow.

## Key Features

- **Brand-Aligned Visual System:** Combines deep industrial navy (`#003366`), technical red accents (`#E30613` inspired by *GEDORE red*), high-contrast light surfaces (`#F4F6F9`), and dark steel/anthracite sections (`#1E242B`).
- **Interactive 3D Hero Showcase:** Mouse-responsive 3D showcase of an automotive tool (torque wrench / ratchet concept) with interactive specification callouts (e.g., steel alloy, release accuracy).
- **Series Positioning (*GEDORE Blue* vs. *GEDORE red*):** Visual comparison presenting heavy-duty flagship tools alongside accessible everyday workshop essentials.
- **DIN / ISO & Category Catalog Filtering:** Multi-dimensional filtering by tool category, technical standards (`DIN 3113`, `DIN EN ISO 6789`, `DIN 3122`, `VDE 1000V`), and series.
- **Slide-Over Cart & Demo Order Flow:** Add/remove items, adjust quantities, calculate VAT (`19% MwSt.`), test a sample promo code (`WERKSTATT10`), generate a simulated order ID, and inspect a mock order status view.

## How It Was Built

Built iteratively in **Lovable** using a component-driven React + TypeScript + Tailwind CSS architecture:

1. **Prompt & Architecture Definition:** Structured the concept around a specific persona (private screwdrivers & tuning/garage owners) rather than a generic industrial catalog.
2. **Design Tokens & Typography:** Defined semantic colors, surface hierarchy, and pairing of geometric sans-serif UI text with monospace styling for part numbers, DIN/ISO codes, and torque values.
3. **Interactive State & Filtering:** Implemented client-side filtering state across categories, standards, and product lines, connected to a shared cart and demo-order state.
4. **3D & Motion Polish:** Added lightweight 3D viewport interaction and subtle Framer Motion transitions to keep the interface responsive without heavy page bloat.
5. **Iterative Refinement:** Refined copy, spacing, visual hierarchy, and edge cases (empty cart states, filter combinations, simulated order confirmation) through targeted prompt iterations.

## Scope & Limitations (Demo Concept)

- **Mock Data & No Real Payments:** Product specs, pricing, stock/order statuses, and promo codes are simulated for demonstration purposes only.
- **3D & Assets:** 3D elements and visual placeholders are lightweight web prototypes intended to demonstrate interaction patterns rather than CAD-accurate engineering models.

 **Live Demo:** https://lovable.dev/preview/0rLtQvFd00ao0jktCemWkhVkpy7EG5BK