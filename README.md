# Oasis Inventory

A sleek, agent-centric inventory management web app with a **Command-First** interface. An AI agent handles stock adjustments through natural language commands.

## Features

- **Agent Command Bar** (Ctrl/Cmd+K) — Natural language stock management. Type commands like `add 20 MacBooks`, `remove 5 iPhones`, `set iPad to 50`, or `reorder AirPods`.
- **Bento Grid Dashboard** — At-a-glance view with total inventory value, low-stock alerts, agent activity feed, and 7-day stock trend sparklines.
- **Inventory Table** — Searchable, filterable product list with inline editing, batch selection, and status tags (In Stock, Low Stock, Out of Stock).
- **Dark Mode by Default** — Deep charcoal backgrounds with emerald/amber accents for a premium SaaS feel.
- **Responsive Design** — Mobile-first layout with bottom-docked command bar on small screens.
- **Smooth Animations** — Framer Motion transitions on all views and interactions.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router, Turbopack)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Shadcn/UI](https://ui.shadcn.com/) components
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/) for sparkline charts
- [cmdk](https://cmdk.paco.me/) for the command palette
- [Lucide Icons](https://lucide.dev/)
- [Geist Font](https://vercel.com/font)

## Getting Started

```bash
# Install dependencies
bun install

# Run the development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Agent Commands

| Command | Example | Action |
|---------|---------|--------|
| `add` | `add 20 MacBooks` | Increase stock by 20 |
| `remove` | `remove 5 iPhones` | Decrease stock by 5 |
| `set` | `set iPad to 50` | Set stock to exactly 50 |
| `reorder` | `reorder AirPods` | Trigger reorder for item |
| `status` | `status` | Show inventory summary |

## Project Structure

```
src/
  app/
    page.tsx          # Main dashboard page
    layout.tsx        # Root layout with Geist font
    globals.css       # Global styles & Tailwind
  components/
    command-bar.tsx   # Agent command palette (Cmd+K)
    dashboard.tsx     # Bento grid dashboard view
    header.tsx        # App header with nav
    inventory-table.tsx # Product list with inline editing
    product-card.tsx  # Mini stock trend chart card
  lib/
    store.ts          # Mock data store & agent logic
    utils.ts          # Utility functions
```
