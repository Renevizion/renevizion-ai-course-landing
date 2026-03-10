# Renevizion AI Course Landing Page

This is a high-conversion landing page for "The Renevizion Method: AI-Native Architecture" course. It features a modern, dark-themed "Vault" aesthetic with Aceternity-style UI components, showcasing the curriculum, tech stack, and a waitlist call-to-action.

## Tech Stack

- **Vite**: Fast development and build tool.
- **React**: Frontend UI library.
- **TypeScript**: Type-safe JavaScript.
- **Tailwind CSS**: Utility-first CSS framework for rapid styling.
- **Framer Motion**: For declarative animations.
- **Lucide**: For a consistent set of SVG icons.
- **React Router Dom**: For client-side routing (though largely for a single page in this application).

## Features

- **Interactive Hero Section**: Engaging introduction to the course.
- **Value Proposition**: Clearly communicates the benefits.
- **Curriculum Section**: Displays course modules (Infrastructure, Generative UI, Agent Workflows) with expandable/collapsible elements.
- **Tech Stack Carousel**: Horizontally scrolling carousel of technologies used (PocketBase, Railway, Vercel).
- **Comparison Table**: Highlights the course's unique advantages.
- **Waitlist CTA**: Prominent call to action for signing up.
- **Custom Hooks**: `useScrollDirection` for animating elements based on scroll, `useAnimateOnView` for triggering Framer Motion animations when elements enter the viewport.

## Development

To get started with the project, clone the repository and install dependencies:

```bash
git clone [repository-url]
cd renevizion-ai-course-landing
npm install
# or yarn install
# or pnpm install
```

### Running the Development Server

```bash
npm run dev
# or yarn dev
# or pnpm dev
```

This will start the development server, usually at `http://localhost:5173`.

### Building for Production

```bash
npm run build
# or yarn build
# or pnpm build
```

This will compile the application into the `dist` directory.

### Previewing the Production Build

```bash
npm run preview
# or yarn preview
# or pnpm preview
```

This will serve the production build locally for testing.
