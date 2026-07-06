# Counter App

A small React + Vite counter project with a custom inline-styled UI. The app lets you increase, decrease, and reset the counter using three separate buttons.

## Features

- Increase the counter by 1
- Decrease the counter by 1
- Reset the counter to 0
- Inline styling inside the JSX files only
- Color scheme with yellow, purple, red, and orange shades

## Project Structure

- `src/App.jsx` - Main app component and counter state
- `src/Increase.jsx` - Increase button component
- `src/Reset.jsx` - Reset button component
- `src/Decrease.jsx` - Decrease button component
- `src/main.jsx` - App entry point

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Scripts

- `npm run dev` - Start the Vite dev server
- `npm run build` - Create a production build
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint across the project

## Notes

The project uses React state with functional updates to keep the counter behavior reliable, and all styling is done directly in the JSX components using inline `style` props.
