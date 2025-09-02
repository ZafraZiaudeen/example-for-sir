# Example React TypeScript App for Sir

This is a simple React application built with TypeScript and Vite, demonstrating React Router navigation and a progress bar component.

## Features

- **Home Page**: Welcome page with navigation link
- **Progress Bar Page**: Displays a customizable progress bar component
- **React Router**: Client-side routing between pages
- **TypeScript**: Full type safety
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible UI components

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <project name>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

- **Home Page (/)**: Displays a welcome message and a link to the progress bar page
- **Progress Bar Page (/progress-bar)**: Shows a progress bar with 3 out of 5 tasks completed as an example

Navigate between pages using the provided links.

## Project Structure

```
src/
├── App.tsx          # Main app component with routing
├── main.tsx         # Entry point, wraps app with BrowserRouter
├── pages/
│   └── Progress-bar.tsx  # Progress bar component
├── components/
│   └── ui/
│       ├── button.tsx    # Button component
│       └── progress.tsx  # Progress bar wrapper
└── lib/
    └── utils.ts          # Utility functions
```

## Technologies Used

- React 18
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- Radix UI
- Lucide React (for icons)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
