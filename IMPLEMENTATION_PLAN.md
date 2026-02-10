# GitStats - Implementation Plan & Architecture

## 1. Project Vision
**Goal:** Transform a basic GitHub user search tool into a professional, data-driven analytics dashboard ("GitStats").
**Target Audience:** Recruiters, Engineering Managers, and Developers looking for a quick, visual overview of a GitHub profile.

## 2. Architecture & Layout Strategy

### A. Layout Evolution
*   **Old Layout:** Single centered column, vertical stacking.
*   **New "Dashboard" Layout:**
    *   **App Shell:** Sticky Header with blur effect + Main Content Area.
    *   **Grid System:** Used CSS Grid (`grid-cols-12`) for responsive design.
        *   **Left Sidebar (Col-span-3):** Persistent User Profile Card.
        *   **Main Content (Col-span-9):** Statistics, Charts, and Repository Lists.

### B. Component Hierarchy
*   `App.tsx`: Manages global state (`userName`) and layout shell.
*   `SearchForm`: Handles user input and "Smart Search" history (LocalStorage).
*   `UserProfile`: The main container for the dashboard grid.
    *   `UserCard`: Visual profile summary.
    *   `StatsContainer`: 4-card grid for high-level metrics (Repos, Followers, etc.).
    *   `Charts`:
        *   `UsedLanguages`: Pie Chart for language distribution.
        *   `PopularRepos`: Horizontal Bar Chart for top-starred projects.
        *   `ForkedRepos`: Vertical Bar Chart for engagement metrics.
    *   `RepoList`: Scrollable list of latest repositories with language badges.

## 3. Technology Stack & Rationale

### Core Framework
*   **React + TypeScript + Vite:** Chosen for speed, type safety, and modern development experience.

### Data Layer
*   **GraphQL + Apollo Client:**
    *   *Why:* GitHub's REST API over-fetches data. GraphQL allows us to request exactly what we need (User info + Repos + Languages) in a single request.
    *   *Benefit:* Reduces network load and simplifies data management.

### Styling & UI
*   **Tailwind CSS:** Utility-first CSS for rapid layout building and consistent spacing.
*   **Shadcn UI (Radix UI + Tailwind):**
    *   *Why:* Provides accessible, unstyled primitives that we can fully customize.
    *   *Components Used:* Cards (for dashboard widgets), Buttons, Inputs, Skeletons (for loading states), Badges.
*   **Lucide React & React Icons:** Consistent, modern iconography to enhance visual hierarchy.

### Data Visualization
*   **Recharts:**
    *   *Why:* Built specifically for React, composable, and supports responsive containers.
    *   *Implementation:* Custom tooltips, multi-color palettes, and responsive wrappers.

## 4. Key Features Implementation

### A. Smart Search
*   **Logic:** We intercept the search submission.
*   **Persistence:** Save valid searches to `localStorage`.
*   **UI:** Display "Recent Searches" as clickable chips below the input for quick navigation.

### B. Professional Theming
*   **Color Palette:** Moved away from default colors to a "Slate & Indigo" theme.
    *   *Background:* Slate-50 (Soft gray) to reduce eye strain.
    *   *Primary:* Indigo-600 (Professional blue/purple) for actions.
    *   *Charts:* Distinct 5-color palette to differentiate data points clearly.

### C. UX Enhancements
*   **Loading Skeletons:** Instead of a spinner, we show a gray placeholder version of the actual dashboard layout. This reduces "layout shift" and feels faster.
*   **Empty States:** A dedicated UI when no user is selected, guiding the user to search.
*   **Error Handling:** Graceful messages when a user is not found.

## 5. Future Roadmap
*   **Dark Mode Toggle:** The CSS variables are already set up for `dark` mode; just need a toggle switch.
*   **Compare Users:** Ability to search two users and compare their stats side-by-side.
*   **Export Data:** Button to download the profile summary as a PDF or Image.
